'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Navbar } from '@/components/layout/Navbar';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Play, Search, Sparkles, Loader2 } from 'lucide-react';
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
      <main className="flex-1 container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto text-center space-y-6 mb-16">
          <h1 className="text-4xl font-bold font-headline">Session Library</h1>
          <p className="text-muted-foreground">
            Tell Disha how you're feeling or what your goals are, and our AI will suggest the perfect session for you.
          </p>
          
          <form onSubmit={handleRecommend} className="relative flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="e.g., 'stiff back' or 'need energy morning flow'..."
                className="pl-10 h-12 rounded-full border-primary/20 focus-visible:ring-primary shadow-sm"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <Button disabled={isAiLoading} type="submit" className="rounded-full h-12 px-6 bg-primary hover:bg-primary/90">
              {isAiLoading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : 'Ask Disha'}
              <Sparkles className="ml-2 w-4 h-4" />
            </Button>
          </form>
        </div>

        {recommendations.length > 0 ? (
          <div className="space-y-8 animate-in fade-in duration-500">
            <h2 className="text-2xl font-bold font-headline flex items-center gap-2">
              <Sparkles className="text-primary" /> Suggested for You
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {recommendations.map((video, idx) => (
                <Card key={video.id} className="overflow-hidden group border-none shadow-lg rounded-2xl bg-secondary/10">
                  <div className="relative aspect-video">
                    <Image 
                      src={`https://picsum.photos/seed/reco${idx}/800/450`} 
                      alt={video.title} 
                      fill 
                      className="object-cover group-hover:scale-105 transition-transform" 
                    />
                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button variant="secondary" size="icon" className="rounded-full w-12 h-12 shadow-xl">
                        <Play className="fill-current" />
                      </Button>
                    </div>
                  </div>
                  <CardHeader className="p-6">
                    <CardTitle className="text-lg line-clamp-1">{video.title}</CardTitle>
                    <CardDescription className="line-clamp-2 mt-1">{video.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="px-6 pb-6">
                    <div className="bg-white/60 p-3 rounded-lg text-xs italic text-muted-foreground border">
                      <strong>Reason:</strong> {video.recommendationReason}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="flex justify-center pt-8">
               <Button variant="ghost" onClick={() => setRecommendations([])} className="text-muted-foreground">Clear recommendations</Button>
            </div>
          </div>
        ) : (
          <div className="space-y-12">
            {isLoading ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-64 rounded-2xl bg-muted animate-pulse" />
                ))}
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {videos?.map((video) => (
                  <Card key={video.id} className="overflow-hidden group border-none shadow-sm hover:shadow-xl transition-all rounded-2xl">
                    <div className="relative aspect-video bg-muted overflow-hidden">
                       <Image 
                         src={video.thumbnailUrl || `https://picsum.photos/seed/${video.id}/800/450`} 
                         alt={video.title} 
                         fill 
                         className="object-cover group-hover:scale-110 transition-transform duration-500" 
                       />
                       <Badge className="absolute top-4 right-4 bg-primary/80 backdrop-blur-sm">{video.durationMinutes} min</Badge>
                       <div className="absolute inset-0 flex items-center justify-center">
                          <Button variant="secondary" size="icon" className="rounded-full w-14 h-14 shadow-lg scale-90 group-hover:scale-100 transition-transform">
                            <Play className="fill-current" />
                          </Button>
                       </div>
                    </div>
                    <CardHeader className="p-6">
                      <div className="flex flex-wrap gap-1 mb-2">
                        {video.tags?.slice(0, 3).map((tag: string) => (
                          <Badge key={tag} variant="outline" className="text-[10px] uppercase tracking-wider">{tag}</Badge>
                        ))}
                      </div>
                      <CardTitle className="text-xl">{video.title}</CardTitle>
                      <CardDescription className="line-clamp-2">
                        {video.description}
                      </CardDescription>
                    </CardHeader>
                  </Card>
                ))}
                {(!videos || videos.length === 0) && (
                  <div className="col-span-full text-center py-24 text-muted-foreground">
                    <p className="text-xl font-bold">The library is currently being updated.</p>
                    <p>Check back soon for new sessions from Disha!</p>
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
