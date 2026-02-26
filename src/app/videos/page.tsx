'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Navbar } from '@/components/layout/Navbar';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Play, Search, Sparkles, Loader2, Video } from 'lucide-react';
import { userVideoRecommender } from '@/ai/flows/user-video-recommender';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection } from 'firebase/firestore';

export default function VideoLibraryPage() {
  const [query, setQuery] = useState('');
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [isAiLoading, setIsAiLoading] = useState(false);

  const db = useFirestore();
  const videosQuery = useMemoFirebase(() => collection(db, 'videoSessions'), [db]);
  const { data: videos, isLoading } = useCollection(videosQuery);

  const handleRecommend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query) return;
    setIsAiLoading(true);
    try {
      const result = await userVideoRecommender({ moodOrGoal: query });
      setRecommendations(result.recommendations);
    } finally {
      setIsAiLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-12 lg:px-12">
        <div className="max-w-3xl mx-auto text-center space-y-8 mb-20 animate-slow-fade">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-bold uppercase tracking-widest">
            <Video className="w-4 h-4" /> Student Library
          </div>
          <h1 className="text-5xl md:text-6xl font-bold font-headline leading-tight">Your Personal Practice</h1>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
            Tell Disha how you're feeling or what your goals are, and our AI will suggest the perfect session for your unique state of mind.
          </p>
          
          <form onSubmit={handleRecommend} className="relative flex flex-col sm:flex-row items-center gap-4 bg-white p-2 rounded-[2.5rem] shadow-2xl border border-primary/5">
            <div className="relative flex-1 w-full">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <Input
                placeholder="e.g., 'stiff back' or 'morning energy'..."
                className="pl-14 h-14 rounded-full border-none focus-visible:ring-0 text-lg placeholder:text-muted-foreground/50"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <Button disabled={isAiLoading} type="submit" className="w-full sm:w-auto rounded-full h-14 px-10 bg-primary hover:bg-primary/90 text-lg font-bold shadow-lg transition-all hover:scale-105">
              {isAiLoading ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : 'Ask Disha'}
              {!isAiLoading && <Sparkles className="ml-2 w-5 h-5" />}
            </Button>
          </form>
        </div>

        {recommendations.length > 0 ? (
          <div className="space-y-12 animate-slow-fade">
            <div className="flex items-center justify-between border-b pb-6">
              <h2 className="text-3xl font-bold font-headline flex items-center gap-3">
                <Sparkles className="text-primary w-8 h-8" /> Suggested for You
              </h2>
              <Button variant="ghost" onClick={() => setRecommendations([])} className="text-muted-foreground font-bold hover:text-primary">Clear AI Results</Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {recommendations.map((video, idx) => (
                <Card key={video.id} className="overflow-hidden group border-none shadow-2xl rounded-[2.5rem] bg-accent/30 hover:bg-accent/50 transition-all">
                  <div className="relative aspect-video">
                    <Image 
                      src={`https://picsum.photos/seed/reco${idx}/800/450`} 
                      alt={video.title} 
                      fill 
                      className="object-cover group-hover:scale-110 transition-transform duration-700" 
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <Button variant="secondary" size="icon" className="rounded-full w-16 h-16 shadow-2xl scale-75 group-hover:scale-100 transition-transform">
                        <Play className="fill-current w-6 h-6" />
                      </Button>
                    </div>
                  </div>
                  <CardHeader className="p-8">
                    <CardTitle className="text-2xl font-headline line-clamp-1">{video.title}</CardTitle>
                    <CardDescription className="line-clamp-2 mt-2 text-base">{video.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="px-8 pb-10">
                    <div className="bg-white/80 backdrop-blur-sm p-5 rounded-2xl text-sm italic text-muted-foreground border border-white/40 shadow-sm leading-relaxed">
                      <strong className="text-primary not-italic font-bold block mb-1">Why Disha recommends this:</strong> 
                      {video.recommendationReason}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-12 animate-slow-fade">
            <div className="flex items-center gap-4 mb-8">
               <h2 className="text-3xl font-bold font-headline">Full Library</h2>
               <div className="h-px flex-1 bg-gradient-to-r from-muted to-transparent" />
            </div>
            
            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="h-80 rounded-[2.5rem] bg-muted animate-pulse" />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                {videos?.map((video) => (
                  <Card key={video.id} className="overflow-hidden group border-none shadow-lg hover:shadow-2xl transition-all duration-500 rounded-[2.5rem] bg-white">
                    <div className="relative aspect-video bg-muted overflow-hidden">
                       <Image 
                         src={video.thumbnailUrl || `https://picsum.photos/seed/${video.id}/800/450`} 
                         alt={video.title} 
                         fill 
                         className="object-cover group-hover:scale-110 transition-transform duration-1000" 
                       />
                       <div className="absolute top-4 right-4 z-10">
                          <Badge className="bg-primary/90 backdrop-blur-md px-4 py-1 rounded-full font-bold shadow-lg">{video.durationMinutes} min</Badge>
                       </div>
                       <div className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/20 transition-all duration-500">
                          <Button variant="secondary" size="icon" className="rounded-full w-16 h-16 shadow-2xl opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                            <Play className="fill-current w-6 h-6" />
                          </Button>
                       </div>
                    </div>
                    <CardHeader className="p-8">
                      <div className="flex flex-wrap gap-2 mb-4">
                        {video.tags?.slice(0, 3).map((tag: string) => (
                          <Badge key={tag} variant="secondary" className="text-[10px] uppercase font-bold tracking-widest px-3 py-1 bg-accent/50">{tag}</Badge>
                        ))}
                      </div>
                      <CardTitle className="text-2xl font-headline group-hover:text-primary transition-colors">{video.title}</CardTitle>
                      <CardDescription className="line-clamp-2 text-base mt-2">
                        {video.description}
                      </CardDescription>
                    </CardHeader>
                  </Card>
                ))}
                {(!videos || videos.length === 0) && (
                  <div className="col-span-full text-center py-32 text-muted-foreground animate-slow-fade">
                    <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mx-auto mb-6">
                       <Video className="w-10 h-10 opacity-20" />
                    </div>
                    <p className="text-2xl font-bold font-headline text-foreground">The library is currently being curated.</p>
                    <p className="text-lg mt-2">Check back soon for new mindful sessions from Disha!</p>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}