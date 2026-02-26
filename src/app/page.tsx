import Image from 'next/image';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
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
    <div className="flex min-h-screen flex-col">
      <Navbar />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative h-[70vh] flex items-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <Image
              src={hero?.imageUrl || ''}
              alt={hero?.description || 'Yoga hero'}
              fill
              className="object-cover brightness-75"
              priority
              data-ai-hint={hero?.imageHint}
            />
          </div>
          <div className="container relative z-10 mx-auto px-4">
            <div className="max-w-2xl space-y-6 animate-in fade-in slide-in-from-left duration-1000">
              <h1 className="font-headline text-5xl md:text-7xl font-bold text-white leading-tight">
                Find Your Inner <span className="text-secondary italic">Balance</span>
              </h1>
              <p className="text-xl text-white/90 font-light max-w-lg">
                Personalized yoga training and mindfulness sessions designed for your unique journey. Start your flow today.
              </p>
              <div className="flex gap-4 pt-4">
                <Button size="lg" className="rounded-full text-lg px-8">
                  Get Started
                </Button>
                <Link href="/videos">
                  <Button variant="outline" size="lg" className="rounded-full text-lg px-8 bg-white/10 text-white border-white/40 hover:bg-white/20">
                    Watch Sessions
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Disha's Profile & Socials */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src={profile?.imageUrl || ''}
                  alt="Disha"
                  fill
                  className="object-cover"
                  data-ai-hint={profile?.imageHint}
                />
              </div>
              <div className="space-y-8">
                <div className="space-y-4">
                  <h2 className="text-4xl font-bold font-headline">About Your Trainer, Disha</h2>
                  <div className="h-1 w-20 bg-primary rounded-full" />
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    With over 8 years of experience in Hatha and Vinyasa yoga, I help individuals reconnect with their bodies through mindful movement and breathwork. My mission is to make yoga accessible and transformative for everyone.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <Card className="bg-white/50 border-none shadow-sm">
                    <CardContent className="p-6 flex items-center gap-4">
                      <Heart className="text-primary w-8 h-8" />
                      <div>
                        <div className="font-bold text-xl">500+</div>
                        <div className="text-sm text-muted-foreground">Students Helped</div>
                      </div>
                    </CardContent>
                  </Card>
                  <Card className="bg-white/50 border-none shadow-sm">
                    <CardContent className="p-6 flex items-center gap-4">
                      <Activity className="text-primary w-8 h-8" />
                      <div>
                        <div className="font-bold text-xl">100+</div>
                        <div className="text-sm text-muted-foreground">Guided Sessions</div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="space-y-4">
                  <h3 className="font-bold">Connect With Me</h3>
                  <div className="flex space-x-4">
                    <Button variant="outline" size="icon" className="rounded-full hover:bg-primary hover:text-white transition-all">
                      <Instagram className="w-5 h-5" />
                    </Button>
                    <Button variant="outline" size="icon" className="rounded-full hover:bg-primary hover:text-white transition-all">
                      <Youtube className="w-5 h-5" />
                    </Button>
                    <Button variant="outline" size="icon" className="rounded-full hover:bg-primary hover:text-white transition-all">
                      <Twitter className="w-5 h-5" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Feature Cards */}
        <section className="py-24 bg-accent/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16 space-y-4">
              <h2 className="text-3xl font-bold font-headline">Holistic Yoga Experience</h2>
              <p className="text-muted-foreground max-w-xl mx-auto">Everything you need to grow your practice, from on-demand videos to private consultations.</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: "Private Sessions",
                  desc: "One-on-one audio/video calls tailored to your level.",
                  icon: <Sparkles className="w-6 h-6" />,
                  link: "/schedule"
                },
                {
                  title: "Video Library",
                  desc: "Access a library of recorded sessions anytime, anywhere.",
                  icon: <Video className="w-6 h-6" />,
                  link: "/videos"
                },
                {
                  title: "Direct Support",
                  desc: "Private chat for personalized guidance and Q&A.",
                  icon: <MessageCircle className="w-6 h-6" />,
                  link: "/chat"
                }
              ].map((feature, idx) => (
                <Card key={idx} className="hover:shadow-lg transition-shadow border-none rounded-3xl overflow-hidden group">
                  <CardContent className="p-8 space-y-4">
                    <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                      {feature.icon}
                    </div>
                    <h3 className="text-xl font-bold">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.desc}</p>
                    <Link href={feature.link} className="inline-flex items-center text-primary font-medium group-hover:underline">
                      Explore More <ArrowRight className="ml-2 w-4 h-4" />
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t py-12">
        <div className="container mx-auto px-4 text-center space-y-4">
          <div className="font-headline text-2xl font-bold text-primary">Yoga With Disha</div>
          <p className="text-muted-foreground text-sm">© 2024 Yoga With Disha. All rights reserved.</p>
          <div className="flex justify-center space-x-6 text-sm text-muted-foreground">
            <Link href="#" className="hover:text-primary">Privacy Policy</Link>
            <Link href="#" className="hover:text-primary">Terms of Service</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}