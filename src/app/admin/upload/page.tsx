'use client';

import { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Sparkles, Upload, ArrowLeft, Loader2, CheckCircle2, FileVideo, X } from 'lucide-react';
import Link from 'next/link';
import { generateVideoContent } from '@/ai/flows/admin-video-content-generator';
import { useToast } from '@/hooks/use-toast';
import { useFirestore, useUser, useStorage } from '@/firebase';
import { collection, serverTimestamp } from 'firebase/firestore';
import { ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage';
import { useRouter } from 'next/navigation';
import { addDocumentNonBlocking } from '@/firebase/non-blocking-updates';

export default function AdminUploadPage() {
  const [form, setForm] = useState({
    originalTitle: '',
    videoTranscript: '',
    yogaStyle: 'Vinyasa',
    durationMinutes: 20
  });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [generated, setGenerated] = useState<any>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  
  const { toast } = useToast();
  const db = useFirestore();
  const storage = useStorage();
  const { user } = useUser();
  const router = useRouter();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (file.type.startsWith('video/')) {
        setSelectedFile(file);
        setForm(prev => ({ ...prev, originalTitle: file.name.split('.')[0] }));
      } else {
        toast({ title: "Invalid File", description: "Please select a video file.", variant: "destructive" });
      }
    }
  };

  const handleGenerate = async () => {
    if (!form.originalTitle) {
      toast({ title: "Error", description: "Please enter at least a rough title or select a file.", variant: "destructive" });
      return;
    }
    setIsGenerating(true);
    try {
      const result = await generateVideoContent({
        originalTitle: form.originalTitle,
        videoTranscript: form.videoTranscript,
        yogaStyle: form.yogaStyle
      });
      setGenerated(result);
      toast({ title: "Content Generated", description: "AI has optimized your video metadata." });
    } catch (err) {
      toast({ title: "AI Error", description: "Failed to generate content. Please try again.", variant: "destructive" });
    } finally {
      setIsGenerating(false);
    }
  };

  const handlePublish = async () => {
    if (!generated || !user || !selectedFile) {
      toast({ title: "Error", description: "Metadata and file are required.", variant: "destructive" });
      return;
    }
    
    setIsUploading(true);
    
    try {
      // 1. Upload file to Firebase Storage
      const storagePath = `videos/${user.uid}/${Date.now()}_${selectedFile.name}`;
      const storageRef = ref(storage, storagePath);
      const uploadTask = uploadBytesResumable(storageRef, selectedFile);

      uploadTask.on('state_changed', 
        (snapshot) => {
          const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
          setUploadProgress(progress);
        }, 
        (error) => {
          console.error("Upload error:", error);
          toast({ title: "Upload Failed", description: error.message, variant: "destructive" });
          setIsUploading(false);
        }, 
        async () => {
          // 2. Get download URL
          const downloadUrl = await getDownloadURL(uploadTask.snapshot.ref);
          
          // 3. Save to Firestore
          const thumbnailSeed = Math.floor(Math.random() * 1000);
          
          addDocumentNonBlocking(collection(db, 'videoSessions'), {
            title: generated.generatedTitle,
            description: generated.description,
            tags: generated.tags,
            videoUrl: downloadUrl,
            thumbnailUrl: `https://picsum.photos/seed/${thumbnailSeed}/800/450`,
            durationMinutes: Number(form.durationMinutes),
            uploadDate: new Date().toISOString(),
            trainerId: user.uid,
            createdAt: serverTimestamp()
          });

          toast({ title: "Success", description: "Session published to student library!" });
          router.push('/admin');
        }
      );
    } catch (err: any) {
      toast({ title: "Error", description: "Could not complete publication.", variant: "destructive" });
      setIsUploading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-muted/30">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto space-y-8">
          <Link href="/admin" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
            <ArrowLeft className="mr-2 w-4 h-4" /> Back to Dashboard
          </Link>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Upload Form */}
            <Card className="border-none shadow-lg rounded-3xl overflow-hidden bg-white">
              <CardHeader className="border-b">
                <CardTitle className="text-xl">Session Details</CardTitle>
                <CardDescription>Upload a video and let AI handle the optimization.</CardDescription>
              </CardHeader>
              <CardContent className="p-8 space-y-6">
                
                {/* File Selection */}
                <div className="space-y-2">
                  <Label>Video File</Label>
                  {!selectedFile ? (
                    <div className="border-2 border-dashed border-muted rounded-3xl p-10 flex flex-col items-center justify-center gap-4 hover:border-primary/50 transition-colors cursor-pointer relative">
                      <Input 
                        type="file" 
                        accept="video/*" 
                        onChange={handleFileChange}
                        className="absolute inset-0 opacity-0 cursor-pointer"
                      />
                      <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                        <Upload className="w-8 h-8" />
                      </div>
                      <div className="text-center">
                        <p className="font-bold">Click or drag to upload</p>
                        <p className="text-xs text-muted-foreground">MP4, MOV or WebM supported</p>
                      </div>
                    </div>
                  ) : (
                    <div className="bg-accent/30 p-4 rounded-2xl flex items-center justify-between border border-primary/10">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-primary/20 rounded-lg text-primary">
                          <FileVideo className="w-5 h-5" />
                        </div>
                        <div className="overflow-hidden">
                          <p className="font-bold text-sm truncate max-w-[150px]">{selectedFile.name}</p>
                          <p className="text-xs text-muted-foreground">{(selectedFile.size / (1024 * 1024)).toFixed(2)} MB</p>
                        </div>
                      </div>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="rounded-full hover:bg-destructive/10 hover:text-destructive"
                        onClick={() => setSelectedFile(null)}
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="title">Video Title</Label>
                  <Input 
                    id="title" 
                    placeholder="e.g., Sunday morning flow" 
                    className="rounded-xl"
                    value={form.originalTitle}
                    onChange={(e) => setForm({...form, originalTitle: e.target.value})}
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="style">Yoga Style</Label>
                    <Input 
                      id="style" 
                      placeholder="e.g., Vinyasa" 
                      className="rounded-xl"
                      value={form.yogaStyle}
                      onChange={(e) => setForm({...form, yogaStyle: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="duration">Duration (mins)</Label>
                    <Input 
                      id="duration" 
                      type="number"
                      className="rounded-xl"
                      value={form.durationMinutes}
                      onChange={(e) => setForm({...form, durationMinutes: Number(e.target.value)})}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="transcript">Notes / Key Focus Points</Label>
                  <Textarea 
                    id="transcript" 
                    placeholder="Focusing on hip openers and breathing..." 
                    className="min-h-[100px] rounded-xl"
                    value={form.videoTranscript}
                    onChange={(e) => setForm({...form, videoTranscript: e.target.value})}
                  />
                </div>
                
                <Button 
                  onClick={handleGenerate}
                  disabled={isGenerating || isUploading}
                  className="w-full h-12 rounded-xl bg-primary hover:bg-primary/90 shadow-md text-white font-bold"
                >
                  {isGenerating ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : <Sparkles className="w-5 h-5 mr-2" />}
                  Generate AI Metadata
                </Button>
              </CardContent>
            </Card>

            {/* AI Result & Final Actions */}
            <div className="space-y-6">
              <Card className={`border-none shadow-lg rounded-3xl overflow-hidden transition-all duration-500 bg-white ${!generated ? 'opacity-50 blur-[1px] grayscale pointer-events-none' : 'opacity-100'}`}>
                <CardHeader className="bg-secondary/10 border-b">
                  <CardTitle className="text-xl flex items-center gap-2">
                    <Sparkles className="text-primary w-5 h-5" /> AI Suggestion
                  </CardTitle>
                  <CardDescription>Optimized for student engagement</CardDescription>
                </CardHeader>
                <CardContent className="p-8 space-y-6">
                  {generated ? (
                    <>
                      <div className="space-y-2">
                        <Label className="text-primary font-bold">Optimized Title</Label>
                        <Input value={generated.generatedTitle} readOnly className="rounded-xl border-primary/20 bg-muted/20" />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-primary font-bold">Rich Description</Label>
                        <Textarea value={generated.description} readOnly className="min-h-[120px] rounded-xl border-primary/20 bg-muted/20" />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-primary font-bold">Tags</Label>
                        <div className="flex flex-wrap gap-2">
                          {generated.tags.map((tag: string, i: number) => (
                            <div key={i} className="px-3 py-1 bg-primary/10 text-primary text-xs rounded-full border border-primary/20 font-bold">
                              #{tag}
                            </div>
                          ))}
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="h-64 flex flex-col items-center justify-center text-muted-foreground gap-4 text-center">
                      <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
                        <Sparkles className="w-8 h-8 opacity-20" />
                      </div>
                      <p className="text-sm">Metadata will appear here after <br/> clicking "Generate AI Metadata".</p>
                    </div>
                  )}
                </CardContent>
                <CardFooter className="p-8 border-t flex flex-col gap-4">
                  {isUploading && (
                    <div className="w-full space-y-2">
                      <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-primary">
                        <span>Uploading...</span>
                        <span>{Math.round(uploadProgress)}%</span>
                      </div>
                      <Progress value={uploadProgress} className="h-2" />
                    </div>
                  )}
                  <Button 
                    onClick={handlePublish} 
                    disabled={!generated || isUploading || !selectedFile} 
                    className="w-full h-12 rounded-xl bg-black text-white hover:bg-black/80 font-bold shadow-lg"
                  >
                    {isUploading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Upload className="w-4 h-4 mr-2" />}
                    Publish to Student Library
                  </Button>
                </CardFooter>
              </Card>

              {generated && !isUploading && (
                <div className="bg-primary/5 p-6 rounded-3xl border border-primary/10 flex items-center gap-4 text-sm text-muted-foreground">
                  <CheckCircle2 className="text-primary w-6 h-6 flex-shrink-0" />
                  <p>Metadata generated! Click <strong>Publish</strong> to upload your video and make it available.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
