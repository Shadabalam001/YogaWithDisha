'use client';

import { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Calendar } from '@/components/ui/calendar';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Phone, Video, Calendar as CalendarIcon, Clock, ChevronRight } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function SchedulePage() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [time, setTime] = useState<string | undefined>();
  const [callType, setCallType] = useState<'audio' | 'video'>('video');
  const { toast } = useToast();

  const handleBook = () => {
    if (!date || !time) return;
    toast({
      title: "Booking Confirmed!",
      description: `Your ${callType} session with Disha is set for ${date.toLocaleDateString()} at ${time}.`,
    });
  };

  const timeSlots = ["09:00 AM", "10:30 AM", "01:00 PM", "03:30 PM", "05:00 PM"];

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-12">
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="text-center space-y-4">
            <h1 className="text-4xl font-bold font-headline">Book a Session</h1>
            <p className="text-muted-foreground">Pick a time for a personalized consultation with Disha.</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Step 1: Select Date */}
            <Card className="lg:col-span-1 border-none shadow-lg rounded-3xl p-4">
              <CardHeader className="pb-2">
                <CardTitle className="text-xl flex items-center gap-2">
                  <CalendarIcon className="w-5 h-5 text-primary" /> 1. Select Date
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  className="rounded-md border-none"
                />
              </CardContent>
            </Card>

            {/* Step 2: Details */}
            <div className="lg:col-span-2 space-y-6">
              <Card className="border-none shadow-lg rounded-3xl p-6">
                <CardHeader>
                  <CardTitle className="text-xl flex items-center gap-2">
                    <Clock className="w-5 h-5 text-primary" /> 2. Pick a Slot
                  </CardTitle>
                  <CardDescription>Available times for {date?.toLocaleDateString()}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  <div className="flex flex-wrap gap-3">
                    {timeSlots.map((slot) => (
                      <Button 
                        key={slot} 
                        variant={time === slot ? 'default' : 'outline'}
                        className={`rounded-full px-6 ${time === slot ? 'shadow-md' : 'hover:border-primary'}`}
                        onClick={() => setTime(slot)}
                      >
                        {slot}
                      </Button>
                    ))}
                  </div>

                  <div className="space-y-4">
                    <Label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Call Type</Label>
                    <RadioGroup defaultValue="video" onValueChange={(val) => setCallType(val as any)} className="flex gap-6">
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="audio" id="audio" />
                        <Label htmlFor="audio" className="flex items-center gap-2 cursor-pointer">
                          <Phone className="w-4 h-4" /> Audio Call
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="video" id="video" />
                        <Label htmlFor="video" className="flex items-center gap-2 cursor-pointer">
                          <Video className="w-4 h-4" /> Video Call
                        </Label>
                      </div>
                    </RadioGroup>
                  </div>
                </CardContent>
              </Card>

              {/* Summary & Action */}
              <Card className="border-none shadow-xl rounded-3xl bg-primary text-white overflow-hidden relative">
                <div className="absolute right-0 top-0 w-32 h-32 bg-white/10 rounded-full translate-x-12 -translate-y-12" />
                <CardContent className="p-8 flex flex-col md:flex-row items-center justify-between gap-6">
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold">Ready to flow?</h3>
                    <p className="text-white/80">
                      {date && time 
                        ? `${callType.charAt(0).toUpperCase() + callType.slice(1)} Call on ${date.toLocaleDateString()} at ${time}`
                        : "Select a date and time to continue."
                      }
                    </p>
                  </div>
                  <Button 
                    disabled={!date || !time}
                    onClick={handleBook}
                    size="lg" 
                    className="bg-white text-primary hover:bg-secondary hover:text-primary-foreground rounded-full px-12 h-14 font-bold text-lg group"
                  >
                    Confirm Booking <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}