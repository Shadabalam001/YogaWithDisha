'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Send, Phone, Video, MoreHorizontal, CheckCircle2 } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function ChatPage() {
  const [messages, setMessages] = useState([
    { id: 1, text: "Hi! How was your session today?", sender: 'disha', time: '10:00 AM' },
    { id: 2, text: "It was great! I felt much more flexible in my hips.", sender: 'user', time: '10:05 AM' },
    { id: 3, text: "That's wonderful to hear. Remember to keep breathing through the tension.", sender: 'disha', time: '10:06 AM' }
  ]);
  const [input, setInput] = useState('');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input) return;
    setMessages([...messages, { id: Date.now(), text: input, sender: 'user', time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]);
    setInput('');
  };

  const dishaProfile = PlaceHolderImages.find(img => img.id === 'profile-disha');

  return (
    <div className="flex flex-col h-screen bg-background">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-8 overflow-hidden">
        <Card className="max-w-4xl mx-auto h-full flex flex-col border-none shadow-2xl rounded-3xl overflow-hidden">
          {/* Chat Header */}
          <div className="p-6 border-b bg-white flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Avatar className="w-12 h-12 border-2 border-primary/20">
                <AvatarImage src={dishaProfile?.imageUrl} />
                <AvatarFallback>D</AvatarFallback>
              </Avatar>
              <div>
                <div className="font-bold flex items-center gap-1.5">
                  Disha Coaching <CheckCircle2 className="w-4 h-4 text-primary fill-current" />
                </div>
                <div className="text-xs text-primary font-medium flex items-center gap-1">
                  <span className="w-2 h-2 bg-primary rounded-full animate-pulse" /> Online
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Link href="/call/direct-audio">
                <Button variant="ghost" size="icon" className="rounded-full text-muted-foreground"><Phone className="w-5 h-5" /></Button>
              </Link>
              <Link href="/call/direct-video">
                <Button variant="ghost" size="icon" className="rounded-full text-muted-foreground"><Video className="w-5 h-5" /></Button>
              </Link>
              <Button variant="ghost" size="icon" className="rounded-full text-muted-foreground"><MoreHorizontal className="w-5 h-5" /></Button>
            </div>
          </div>

          {/* Chat Messages */}
          <ScrollArea className="flex-1 p-6 bg-[#f8faf8]">
            <div className="space-y-6">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[75%] space-y-1`}>
                    <div className={`px-5 py-3 rounded-2xl text-sm shadow-sm ${
                      msg.sender === 'user' 
                        ? 'bg-primary text-white rounded-tr-none' 
                        : 'bg-white text-foreground rounded-tl-none border'
                    }`}>
                      {msg.text}
                    </div>
                    <div className={`text-[10px] text-muted-foreground ${msg.sender === 'user' ? 'text-right' : 'text-left'}`}>
                      {msg.time}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>

          {/* Chat Input */}
          <div className="p-6 bg-white border-t">
            <form onSubmit={handleSend} className="flex gap-2">
              <Input 
                placeholder="Type a message to Disha..." 
                className="rounded-full h-12 bg-muted/30 border-none focus-visible:ring-primary px-6"
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />
              <Button type="submit" size="icon" className="rounded-full w-12 h-12 bg-primary hover:bg-primary/90 shadow-lg">
                <Send className="w-5 h-5" />
              </Button>
            </form>
          </div>
        </Card>
      </main>
    </div>
  );
}
