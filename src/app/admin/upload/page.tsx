'use client';

import { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Sparkles, Upload, ArrowLeft, Loader2, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import { generateVideoContent } from '@/ai/flows/admin-video-content-generator';
import { useToast } from '@/hooks/use-toast';

export default function AdminUploadPage() {
  const [form, setForm] = useState({
    originalTitle: '',
    videoTranscript: '',
    yogaStyle: 'Vinyasa'
  });
  const [generated, setGenerated] = useState<any>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();

  const handleGenerate = async () => {
    if (!form.originalTitle) {
      toast({ title: "Error", description: "Please enter at least a rough title.", variant: "destructive" });
      return;
    }
    setIsGenerating(true);
    try {
      const result = await generateVideoContent(form);
      setGenerated(result);
      toast({ title: "Content Generated", description: "AI has optimized your video metadata." });
    } catch (err) {
      toast({ title: "AI Error", description: "Failed to generate content.", variant: "destructive" });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSave = () => {
    toast({ title: "Video Saved", description: "Your session has been added to the library." });
    // In a real app, redirect or clear form
  };

  return (
    <div className="flex flex-col min-h-screen bg-muted/30">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto space-y-8">
          <Link href="/admin" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary">
            <ArrowLeft className="mr-2 w-4 h-4" /> Back to Dashboard
          </Link>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Upload Form */}
            <Card className="border-none shadow-lg rounded-3xl overflow-hidden">
              <CardHeader className="bg-white border-b">
                <CardTitle className="text-xl">New Session Details</CardTitle>
                <CardDescription>Enter rough details to let AI assist you.</CardDescription>
              </CardHeader>
              <CardContent className="p-8 space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="title">Original Title</Label>
                  <Input 
                    id="title" 
                    placeholder="e.g., Morning flow 1" 
                    className="rounded-xl"
                    value={form.originalTitle}
                    onChange={(e) => setForm({...form, originalTitle: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="style">Yoga Style</Label>
                  <Input 
                    id="style" 
                    placeholder="e.g., Vinyasa, Hatha" 
                    className="rounded-xl"
                    value={form.yogaStyle}
                    onChange={(e) => setForm({...form, yogaStyle: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="transcript">Video Transcript / Notes (Optional)</Label>
                  <Textarea 
                    id="transcript" 
                    placeholder="Describe what happens in the video..." 
                    className="min-h-[150px] rounded-xl"
                    value={form.videoTranscript}
                    onChange={(e) => setForm({...form, videoTranscript: e.target.value})}
                  />
                </div>
                <Button 
                  onClick={handleGenerate}
                  disabled={isGenerating}
                  className="w-full h-12 rounded-xl bg-primary hover:bg-primary/90 shadow-md"
                >
                  {isGenerating ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : <Sparkles className="w-5 h-5 mr-2" />}
                  Generate AI Metadata
                </Button>
              </CardContent>
            </Card>

            {/* AI Result */}
            <div className="space-y-6">
              <Card className={`border-none shadow-lg rounded-3xl overflow-hidden transition-all duration-500 ${!generated ? 'opacity-50 blur-[2px] pointer-events-none' : 'opacity-100'}`}>
                <CardHeader className="bg-secondary/20 border-b">
                  <CardTitle className="text-xl flex items-center gap-2">
                    <Sparkles className="text-primary w-5 h-5" /> AI Suggestion
                  </CardTitle>
                  <CardDescription>Optimized for engagement and SEO</CardDescription>
                </CardHeader>
                <CardContent className="p-8 space-y-6">
                  {generated ? (
                    <>
                      <div className="space-y-2">
                        <Label className="text-primary">Generated Title</Label>
                        <Input value={generated.generatedTitle} readOnly className="rounded-xl border-primary/20 bg-white" />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-primary">Description</Label>
                        <Textarea value={generated.description} readOnly className="min-h-[120px] rounded-xl border-primary/20 bg-white" />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-primary">Tags</Label>
                        <div className="flex flex-wrap gap-2">
                          {generated.tags.map((tag: string, i: number) => (
                            <div key={i} className="px-3 py-1 bg-primary/10 text-primary text-xs rounded-full border border-primary/20 font-medium">
                              #{tag}
                            </div>
                          ))}
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="h-64 flex flex-col items-center justify-center text-muted-foreground gap-4 text-center">
                      <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
                        <Sparkles className="w-8 h-8" />
                      </div>
                      <p>Click "Generate" to see AI suggestions <br/> for your video content.</p>
                    </div>
                  )}
                </CardContent>
                <CardFooter className="p-8 bg-white border-t">
                  <Button onClick={handleSave} disabled={!generated} className="w-full h-12 rounded-xl bg-black text-white hover:bg-black/80">
                    <Upload className="w-4 h-4 mr-2" /> Publish Session
                  </Button>
                </CardFooter>
              </Card>

              {generated && (
                <div className="bg-white/50 p-6 rounded-3xl border border-dashed flex items-center gap-4 text-sm text-muted-foreground">
                  <CheckCircle2 className="text-primary w-6 h-6 flex-shrink-0" />
                  AI optimized content helps your students find exactly what they need for their morning practice.
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}