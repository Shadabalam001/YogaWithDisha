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
    <div className="flex flex-col min-h-screen bg-muted/30">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-12">
        <div className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <h1 className="text-3xl font-bold font-headline">Admin Dashboard</h1>
              <p className="text-muted-foreground">Manage your yoga studio and content.</p>
            </div>
            <Link href="/admin/upload">
              <Button className="rounded-full px-6 bg-primary hover:bg-primary/90 shadow-lg">
                <Plus className="mr-2 w-4 h-4" /> Upload Session
              </Button>
            </Link>
          </div>

          {/* Stats Grid */}
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { label: 'Total Students', value: '1,248', icon: <Users />, color: 'bg-blue-500' },
              { label: 'Total Views', value: '45.2k', icon: <TrendingUp />, color: 'bg-green-500' },
              { label: 'Active Videos', value: videos?.length.toString() || '0', icon: <Video />, color: 'bg-primary' },
              { label: 'Upcoming Calls', value: '8', icon: <Calendar />, color: 'bg-orange-500' },
            ].map((stat, i) => (
              <Card key={i} className="border-none shadow-sm rounded-2xl overflow-hidden">
                <CardContent className="p-6 flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{stat.label}</p>
                    <p className="text-3xl font-bold">{stat.value}</p>
                  </div>
                  <div className={`p-3 rounded-xl text-white ${stat.color}`}>
                    {stat.icon}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <Card className="lg:col-span-2 border-none shadow-sm rounded-3xl overflow-hidden">
              <CardHeader className="bg-white p-6 border-b">
                <CardTitle className="text-xl">Session Library</CardTitle>
                <CardDescription>Manage your recorded yoga sessions</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                {isLoading ? (
                  <div className="p-12 flex justify-center">
                    <Loader2 className="w-8 h-8 animate-spin text-primary" />
                  </div>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Video Title</TableHead>
                        <TableHead>Duration</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Action</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {videos?.map((video) => (
                        <TableRow key={video.id}>
                          <TableCell className="font-medium">{video.title}</TableCell>
                          <TableCell>{video.durationMinutes}m</TableCell>
                          <TableCell>{new Date(video.uploadDate).toLocaleDateString()}</TableCell>
                          <TableCell><Badge variant="outline" className="text-green-600 bg-green-50 border-green-200">Published</Badge></TableCell>
                          <TableCell className="text-right">
                            <Button variant="ghost" size="sm">Edit</Button>
                          </TableCell>
                        </TableRow>
                      ))}
                      {(!videos || videos.length === 0) && (
                        <TableRow>
                          <TableCell colSpan={5} className="text-center py-12 text-muted-foreground">
                            No videos uploaded yet.
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                )}
                <div className="p-4 border-t text-center">
                  <Link href="/videos" className="text-sm font-medium text-primary hover:underline flex items-center justify-center gap-1">
                    View library as student <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-6">
              <Card className="border-none shadow-sm rounded-3xl p-6 bg-white">
                <CardHeader className="px-0 pt-0">
                  <CardTitle className="text-xl flex items-center gap-2"><Calendar className="text-primary w-5 h-5" /> Today's Schedule</CardTitle>
                </CardHeader>
                <CardContent className="px-0 space-y-4">
                  {[
                    { id: '123', time: '10:30 AM', user: 'Sarah Jenkins', type: 'Video' },
                    { id: '456', time: '02:00 PM', user: 'Michael Chen', type: 'Audio' },
                  ].map((call, i) => (
                    <div key={i} className="flex items-center justify-between p-3 rounded-2xl bg-muted/40 border border-muted-foreground/10">
                      <div>
                        <p className="font-bold">{call.user}</p>
                        <p className="text-xs text-muted-foreground">{call.time} • {call.type} Call</p>
                      </div>
                      <Link href={`/call/${call.id}`}>
                        <Button size="sm" variant="outline" className="rounded-full">Start</Button>
                      </Link>
                    </div>
                  ))}
                  <Button variant="ghost" className="w-full text-muted-foreground">Manage Schedule</Button>
                </CardContent>
              </Card>

              <Card className="border-none shadow-sm rounded-3xl p-6 bg-primary text-white">
                <CardHeader className="px-0 pt-0">
                  <CardTitle className="text-lg">AI Assistant Tips</CardTitle>
                </CardHeader>
                <CardContent className="px-0 text-sm opacity-90">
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
