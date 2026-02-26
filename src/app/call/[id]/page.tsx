'use client';

import { useState, useEffect, useRef } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { Mic, MicOff, Video, VideoOff, PhoneOff, Maximize2, MoreVertical } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function CallPage() {
  const { id } = useParams();
  const router = useRouter();
  const { toast } = useToast();
  
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const dishaProfile = PlaceHolderImages.find(img => img.id === 'profile-disha');

  useEffect(() => {
    setIsMounted(true);
    const getCameraPermission = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        setHasCameraPermission(true);
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error('Error accessing camera:', error);
        setHasCameraPermission(false);
        toast({
          variant: 'destructive',
          title: 'Camera Access Denied',
          description: 'Please enable camera permissions in your browser settings to use this app.',
        });
      }
    };

    getCameraPermission();

    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
        tracks.forEach(track => track.stop());
      }
    };
  }, [toast]);

  const handleEndCall = () => {
    router.back();
  };

  if (!isMounted) return <div className="min-h-screen bg-zinc-950" />;

  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col p-4 md:p-8">
      {/* Header Info */}
      <div className="flex justify-between items-center mb-6">
        <div className="text-white">
          <h1 className="font-bold text-lg">Yoga Session with Disha</h1>
          <p className="text-zinc-500 text-sm">Session ID: {id}</p>
        </div>
        <div className="bg-zinc-800 px-4 py-2 rounded-full text-white text-sm font-mono">
          00:12:45
        </div>
      </div>

      <div className="flex-1 relative flex items-center justify-center">
        {/* Main Remote Video (Disha) */}
        <div className="w-full h-full max-w-5xl aspect-video bg-zinc-900 rounded-3xl overflow-hidden relative shadow-2xl border border-zinc-800">
           <Image 
             src={dishaProfile?.imageUrl || ''} 
             alt="Disha" 
             fill 
             className="object-cover brightness-75"
             data-ai-hint="female instructor"
           />
           <div className="absolute bottom-6 left-6 flex items-center gap-3 bg-black/40 p-3 rounded-2xl backdrop-blur-md">
             <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
             <span className="text-white font-bold text-lg">Disha (Coaching)</span>
           </div>
        </div>

        {/* User Local Video (Self) */}
        <div className="absolute bottom-8 right-8 w-48 md:w-72 aspect-video bg-zinc-800 rounded-2xl overflow-hidden shadow-2xl border-2 border-white/10 group">
          <video 
            ref={videoRef} 
            className={`w-full h-full object-cover transition-opacity duration-300 ${isVideoOff ? 'opacity-0' : 'opacity-100'}`} 
            autoPlay 
            muted 
          />
          {isVideoOff && (
            <div className="absolute inset-0 flex items-center justify-center bg-zinc-900 text-zinc-500">
              <VideoOff className="w-12 h-12" />
            </div>
          )}
          {hasCameraPermission === false && (
            <div className="absolute inset-0 flex items-center justify-center bg-zinc-900 text-white p-4 text-center text-xs">
              <p>Camera access required</p>
            </div>
          )}
          <div className="absolute bottom-3 left-3 text-xs text-white/80 bg-black/60 px-3 py-1 rounded-full backdrop-blur-sm">
            You
          </div>
        </div>

        {/* Permission Alert */}
        {hasCameraPermission === false && (
          <div className="absolute top-8 left-1/2 -translate-x-1/2 w-full max-w-md animate-in fade-in slide-in-from-top-4 duration-500">
            <Alert variant="destructive" className="bg-destructive/90 text-white border-none shadow-2xl backdrop-blur-md">
              <AlertTitle className="font-bold">Camera Access Required</AlertTitle>
              <AlertDescription>
                Please allow camera access to participate in the video call.
              </AlertDescription>
            </Alert>
          </div>
        )}
      </div>

      {/* Call Controls */}
      <div className="h-32 flex items-center justify-center gap-4 md:gap-8">
        <Button 
          variant="outline" 
          size="icon" 
          className={`w-14 h-14 rounded-full border-zinc-700 bg-zinc-900 hover:bg-zinc-800 text-white transition-all ${isMuted ? 'bg-red-500/20 text-red-500 border-red-500/50 hover:bg-red-500/30' : ''}`}
          onClick={() => setIsMuted(!isMuted)}
        >
          {isMuted ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
        </Button>
        <Button 
          variant="outline" 
          size="icon" 
          className={`w-14 h-14 rounded-full border-zinc-700 bg-zinc-900 hover:bg-zinc-800 text-white transition-all ${isVideoOff ? 'bg-red-500/20 text-red-500 border-red-500/50 hover:bg-red-500/30' : ''}`}
          onClick={() => setIsVideoOff(!isVideoOff)}
        >
          {isVideoOff ? <VideoOff className="w-6 h-6" /> : <Video className="w-6 h-6" />}
        </Button>
        <Button 
          variant="destructive" 
          size="icon" 
          className="w-16 h-16 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all bg-red-600"
          onClick={handleEndCall}
        >
          <PhoneOff className="w-8 h-8" />
        </Button>
        <Button variant="outline" size="icon" className="w-14 h-14 rounded-full border-zinc-700 bg-zinc-900 hover:bg-zinc-800 text-white">
          <Maximize2 className="w-6 h-6" />
        </Button>
        <Button variant="outline" size="icon" className="w-14 h-14 rounded-full border-zinc-700 bg-zinc-900 hover:bg-zinc-800 text-white">
          <MoreVertical className="w-6 h-6" />
        </Button>
      </div>
    </div>
  );
}
