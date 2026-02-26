import Image from 'next/image';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';
import { 
  Instagram, 
  Youtube, 
  Twitter, 
  ArrowRight, 
  Sparkles, 
  Heart, 
  Activity, 
  Video, 
  MessageCircle 
} from 'lucide-react';

export default function Home() {
  const hero = PlaceHolderImages.find(img => img.id === 'hero-yoga');
  const profile = PlaceHolderImages.find(img => img.id === 'profile-disha');

  return (
    <div className="flex min-h-screen flex-col bg-background selection:bg-primary/20">
      <Navbar />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative h-[85vh] md:h-[75vh] flex items-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <Image
              src={hero?.imageUrl || ''}
              alt={hero?.description || 'Yoga hero'}
              fill
              className="object-cover brightness-75 transition-transform duration-[20s] hover:scale-110"
              priority
              data-ai-hint={hero?.imageHint}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
          </div>
          <div className="container relative z-10 mx-auto px-4 lg:px-12">
            <div className="max-w-3xl space-y-8 animate-slow-fade">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-sm font-medium">
                <Sparkles className="w-4 h-4 text-secondary" />
                <span>Modern Yoga for a Balanced Life</span>
              </div>
              <h1 className="font-headline text-5xl sm:text-6xl md:text-8xl font-bold text-white leading-[1.1] tracking-tight">
                Find Your Inner <br/> <span className="text-primary italic">Balance</span>
              </h1>
              <p className="text-lg md:text-xl text-white/90 font-light max-w-xl leading-relaxed">
                Personalized yoga training and mindfulness sessions designed for your unique journey. Start your flow today with Disha.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button size="lg" className="rounded-full text-lg px-10 h-14 shadow-xl hover:scale-105 transition-transform">
                  Start Your Journey
                </Button>
                <Link href="/videos">
                  <Button variant="outline" size="lg" className="rounded-full text-lg px-10 h-14 bg-white/10 text-white border-white/40 hover:bg-white/20 backdrop-blur-sm">
                    Browse Sessions
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Disha's Profile & Socials */}
        <section className="py-24 md:py-32 bg-background">
          <div className="container mx-auto px-4 lg:px-12">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="relative aspect-[4/5] md:aspect-[3/4] rounded-[2.5rem] overflow-hidden shadow-2xl animate-slow-fade">
                <Image
                  src={profile?.imageUrl || ''}
                  alt="Disha"
                  fill
                  className="object-cover"
                  data-ai-hint={profile?.imageHint}
                />
              </div>
              <div className="space-y-10 animate-slow-fade">
                <div className="space-y-6">
                  <div className="text-primary font-bold uppercase tracking-widest text-sm">Meet Your Instructor</div>
                  <h2 className="text-4xl md:text-5xl font-bold font-headline leading-tight">About Your Trainer, Disha</h2>
                  <div className="h-1.5 w-24 bg-primary/30 rounded-full" />
                  <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                    With over 8 years of experience in Hatha and Vinyasa yoga, I help individuals reconnect with their bodies through mindful movement and breathwork. My mission is to make yoga accessible and transformative for everyone.
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <Card className="bg-accent/30 border-none shadow-sm rounded-3xl group hover:bg-accent/50 transition-colors">
                    <CardContent className="p-8 flex items-center gap-6">
                      <div className="p-3 rounded-2xl bg-white shadow-sm group-hover:scale-110 transition-transform">
                        <Heart className="text-primary w-8 h-8" />
                      </div>
                      <div>
                        <div className="font-bold text-2xl tracking-tight">500+</div>
                        <div className="text-sm text-muted-foreground font-medium">Students Helped</div>
                      </div>
                    </CardContent>
                  </Card>
                  <Card className="bg-accent/30 border-none shadow-sm rounded-3xl group hover:bg-accent/50 transition-colors">
                    <CardContent className="p-8 flex items-center gap-6">
                      <div className="p-3 rounded-2xl bg-white shadow-sm group-hover:scale-110 transition-transform">
                        <Activity className="text-primary w-8 h-8" />
                      </div>
                      <div>
                        <div className="font-bold text-2xl tracking-tight">100+</div>
                        <div className="text-sm text-muted-foreground font-medium">Guided Sessions</div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="space-y-6">
                  <h3 className="font-bold text-lg uppercase tracking-wider text-muted-foreground">Follow the flow</h3>
                  <div className="flex space-x-4">
                    {[Instagram, Youtube, Twitter].map((Icon, i) => (
                      <Button key={i} variant="outline" size="icon" className="w-12 h-12 rounded-full hover:bg-primary hover:text-white transition-all shadow-sm border-muted-foreground/20">
                        <Icon className="w-5 h-5" />
                      </Button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Feature Cards */}
        <section className="py-24 md:py-32 bg-secondary/30">
          <div className="container mx-auto px-4 lg:px-12">
            <div className="text-center mb-20 space-y-4 max-w-2xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-bold font-headline leading-tight">Holistic Yoga Experience</h2>
              <p className="text-lg text-muted-foreground">Everything you need to grow your practice, from on-demand videos to private consultations.</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8 md:gap-12">
              {[
                {
                  title: "Private Sessions",
                  desc: "One-on-one audio/video calls tailored to your level.",
                  icon: <Sparkles className="w-6 h-6" />,
                  link: "/schedule",
                  color: "bg-blue-50 text-blue-600"
                },
                {
                  title: "Video Library",
                  desc: "Access a library of recorded sessions anytime, anywhere.",
                  icon: <Video className="w-6 h-6" />,
                  link: "/videos",
                  color: "bg-green-50 text-green-600"
                },
                {
                  title: "Direct Support",
                  desc: "Private chat for personalized guidance and Q&A.",
                  icon: <MessageCircle className="w-6 h-6" />,
                  link: "/chat",
                  color: "bg-orange-50 text-orange-600"
                }
              ].map((feature, idx) => (
                <Card key={idx} className="hover:shadow-2xl transition-all border-none rounded-[2.5rem] overflow-hidden group bg-white shadow-lg animate-slow-fade">
                  <CardContent className="p-10 space-y-6">
                    <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center transition-all group-hover:scale-110", feature.color)}>
                      {feature.icon}
                    </div>
                    <h3 className="text-2xl font-bold tracking-tight">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
                    <Link href={feature.link} className="inline-flex items-center text-primary font-bold group-hover:gap-4 transition-all group-hover:underline pt-4">
                      Explore More <ArrowRight className="ml-2 w-5 h-5" />
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t py-16 md:py-24">
        <div className="container mx-auto px-4 lg:px-12 flex flex-col items-center text-center space-y-10">
          <div className="font-headline text-3xl font-bold text-primary group cursor-default">
            Yoga With Disha
          </div>
          <div className="flex flex-wrap justify-center gap-8 md:gap-12 text-sm font-medium text-muted-foreground uppercase tracking-widest">
            <Link href="/videos" className="hover:text-primary transition-colors">Sessions</Link>
            <Link href="/chat" className="hover:text-primary transition-colors">Chat</Link>
            <Link href="/schedule" className="hover:text-primary transition-colors">Bookings</Link>
            <Link href="/admin/login" className="hover:text-primary transition-colors">Admin</Link>
          </div>
          <div className="h-px w-full max-w-4xl bg-gradient-to-r from-transparent via-muted to-transparent" />
          <div className="space-y-4">
            <p className="text-muted-foreground text-sm font-medium">© 2024 Yoga With Disha. All rights reserved.</p>
            <div className="flex justify-center space-x-8 text-xs font-bold text-muted-foreground/60">
              <Link href="#" className="hover:text-primary uppercase tracking-tighter">Privacy Policy</Link>
              <Link href="#" className="hover:text-primary uppercase tracking-tighter">Terms of Service</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
