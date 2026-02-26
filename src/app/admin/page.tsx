'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Plus, Video, Users, Calendar, Settings, ArrowRight, TrendingUp, Loader2 } from 'lucide-react';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection } from 'firebase/firestore';

export default function AdminDashboard() {
  const db = useFirestore();
  const videosQuery = useMemoFirebase(() => collection(db, 'videoSessions'), [db]);
  const { data: videos, isLoading } = useCollection(videosQuery);

  return (
    <div className="flex flex-col min-h-screen bg-muted/40">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-8 md:py-12">
        <div className="space-y-8 animate-slow-fade">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1">
              <h1 className="text-3xl md:text-4xl font-bold font-headline">Admin Dashboard</h1>
              <p className="text-muted-foreground">Manage your yoga studio and content.</p>
            </div>
            <Link href="/admin/upload" className="w-full md:w-auto">
              <Button className="w-full md:w-auto rounded-full px-8 h-12 bg-primary hover:bg-primary/90 shadow-xl font-bold">
                <Plus className="mr-2 w-5 h-5" /> Upload Session
              </Button>
            </Link>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { label: 'Total Students', value: '1,248', icon: <Users />, color: 'bg-blue-500' },
              { label: 'Total Views', value: '45.2k', icon: <TrendingUp />, color: 'bg-green-500' },
              { label: 'Active Videos', value: videos?.length.toString() || '0', icon: <Video />, color: 'bg-primary' },
              { label: 'Upcoming Calls', value: '8', icon: <Calendar />, color: 'bg-orange-500' },
            ].map((stat, i) => (
              <Card key={i} className="border-none shadow-md rounded-[2rem] overflow-hidden group hover:scale-105 transition-transform duration-300">
                <CardContent className="p-8 flex items-center justify-between">
                  <div className="space-y-2">
                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-[0.2em]">{stat.label}</p>
                    <p className="text-3xl font-bold font-headline">{stat.value}</p>
                  </div>
                  <div className={`p-4 rounded-2xl text-white shadow-lg ${stat.color}`}>
                    {stat.icon}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <Card className="lg:col-span-2 border-none shadow-lg rounded-[2.5rem] overflow-hidden bg-white">
              <CardHeader className="p-8 border-b">
                <CardTitle className="text-2xl font-headline">Session Library</CardTitle>
                <CardDescription>Manage your recorded yoga sessions</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                {isLoading ? (
                  <div className="p-12 flex justify-center">
                    <Loader2 className="w-8 h-8 animate-spin text-primary" />
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader className="bg-muted/30">
                        <TableRow>
                          <TableHead className="px-8">Video Title</TableHead>
                          <TableHead>Duration</TableHead>
                          <TableHead className="hidden sm:table-cell">Date</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead className="text-right px-8">Action</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {videos?.map((video) => (
                          <TableRow key={video.id} className="hover:bg-muted/10 transition-colors">
                            <TableCell className="font-bold px-8 py-6">{video.title}</TableCell>
                            <TableCell>{video.durationMinutes}m</TableCell>
                            <TableCell className="hidden sm:table-cell text-muted-foreground">
                              {new Date(video.uploadDate).toLocaleDateString()}
                            </TableCell>
                            <TableCell>
                              <Badge variant="outline" className="rounded-full px-3 text-green-600 bg-green-50 border-green-200">Published</Badge>
                            </TableCell>
                            <TableCell className="text-right px-8">
                              <Button variant="ghost" size="sm" className="font-bold hover:bg-primary/5 hover:text-primary">Edit</Button>
                            </TableCell>
                          </TableRow>
                        ))}
                        {(!videos || videos.length === 0) && (
                          <TableRow>
                            <TableCell colSpan={5} className="text-center py-24 text-muted-foreground">
                              No videos uploaded yet.
                            </TableCell>
                          </TableRow>
                        )}
                      </TableBody>
                    </Table>
                  </div>
                )}
                <div className="p-6 border-t text-center">
                  <Link href="/videos" className="text-sm font-bold text-primary hover:underline flex items-center justify-center gap-2 group">
                    View library as student <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-8">
              <Card className="border-none shadow-lg rounded-[2.5rem] p-8 bg-white">
                <CardHeader className="px-0 pt-0">
                  <CardTitle className="text-2xl font-headline flex items-center gap-3">
                    <Calendar className="text-primary w-6 h-6" /> Today's Schedule
                  </CardTitle>
                </CardHeader>
                <CardContent className="px-0 space-y-6">
                  {[
                    { id: '123', time: '10:30 AM', user: 'Sarah Jenkins', type: 'Video' },
                    { id: '456', time: '02:00 PM', user: 'Michael Chen', type: 'Audio' },
                  ].map((call, i) => (
                    <div key={i} className="flex items-center justify-between p-5 rounded-3xl bg-accent/30 border border-primary/5 group hover:bg-accent/50 transition-all">
                      <div>
                        <p className="font-bold text-lg">{call.user}</p>
                        <p className="text-xs font-medium text-muted-foreground uppercase tracking-widest">{call.time} • {call.type} Call</p>
                      </div>
                      <Link href={`/call/${call.id}`}>
                        <Button size="sm" variant="outline" className="rounded-full px-6 font-bold shadow-sm">Start</Button>
                      </Link>
                    </div>
                  ))}
                  <Button variant="ghost" className="w-full text-muted-foreground font-bold hover:text-primary">Manage Full Schedule</Button>
                </CardContent>
              </Card>

              <Card className="border-none shadow-xl rounded-[2.5rem] p-10 bg-primary text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full translate-x-12 -translate-y-12" />
                <CardHeader className="px-0 pt-0">
                  <CardTitle className="text-xl font-headline">AI Assistant Tips</CardTitle>
                </CardHeader>
                <CardContent className="px-0 text-lg opacity-90 font-light leading-relaxed">
                  "Looks like 'Back Pain' related sessions are trending. Try uploading a 15-min focused flow this week!"
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}