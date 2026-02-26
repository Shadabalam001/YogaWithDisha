import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Video, MessageCircle, Calendar, User, LayoutDashboard } from 'lucide-react';

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center space-x-2">
            <span className="font-headline text-xl font-bold tracking-tight text-primary">Yoga With Disha</span>
          </Link>
        </div>

        <div className="hidden md:flex items-center space-x-6 text-sm font-medium">
          <Link href="/videos" className="transition-colors hover:text-primary flex items-center gap-1.5">
            <Video className="w-4 h-4" /> Videos
          </Link>
          <Link href="/chat" className="transition-colors hover:text-primary flex items-center gap-1.5">
            <MessageCircle className="w-4 h-4" /> Private Chat
          </Link>
          <Link href="/schedule" className="transition-colors hover:text-primary flex items-center gap-1.5">
            <Calendar className="w-4 h-4" /> Schedule
          </Link>
        </div>

        <div className="flex items-center space-x-4">
          <Link href="/admin">
            <Button variant="ghost" size="sm" className="hidden sm:flex items-center gap-2">
              <LayoutDashboard className="w-4 h-4" /> Admin
            </Button>
          </Link>
          <Button variant="default" size="sm" className="rounded-full px-6">
            Log In
          </Button>
        </div>
      </div>
    </nav>
  );
}