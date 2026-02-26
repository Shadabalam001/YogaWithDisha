'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Video, MessageCircle, Calendar, LayoutDashboard, LogOut, Menu } from 'lucide-react';
import { useUser, useAuth } from '@/firebase';
import { signOut } from 'firebase/auth';
import { useRouter, usePathname } from 'next/navigation';
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { useState } from 'react';
import { cn } from '@/lib/utils';

export function Navbar() {
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = async () => {
    await signOut(auth);
    router.push('/');
  };

  const navLinks = [
    { href: '/videos', label: 'Videos', icon: Video },
    { href: '/chat', label: 'Private Chat', icon: MessageCircle },
    { href: '/schedule', label: 'Schedule', icon: Calendar },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 lg:px-8">
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center space-x-2 group">
            <span className="font-headline text-xl font-bold tracking-tight text-primary transition-transform group-hover:scale-105">Yoga With Disha</span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8 text-sm font-medium">
          {navLinks.map((link) => (
            <Link 
              key={link.href}
              href={link.href} 
              className={cn(
                "transition-all hover:text-primary flex items-center gap-1.5 px-2 py-1 rounded-md",
                pathname === link.href ? "text-primary bg-primary/5" : "text-muted-foreground"
              )}
            >
              <link.icon className="w-4 h-4" /> {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center space-x-3">
          {!isUserLoading && user ? (
            <>
              <Link href="/admin" className="hidden sm:block">
                <Button variant="ghost" size="sm" className="items-center gap-2 text-primary font-bold">
                  <LayoutDashboard className="w-4 h-4" /> Admin
                </Button>
              </Link>
              <Button variant="outline" size="sm" className="rounded-full shadow-sm" onClick={handleLogout}>
                <LogOut className="w-4 h-4 sm:mr-2" /> <span className="hidden sm:inline">Log Out</span>
              </Button>
            </>
          ) : (
            <Link href="/admin/login">
              <Button variant="default" size="sm" className="rounded-full px-6 font-bold shadow-md">
                Log In
              </Button>
            </Link>
          )}

          {/* Mobile Menu Trigger */}
          <div className="md:hidden">
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full">
                  <Menu className="w-6 h-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[85%] sm:w-[350px] rounded-l-3xl">
                <SheetHeader className="text-left border-b pb-4">
                  <SheetTitle className="text-primary font-headline">Navigation</SheetTitle>
                </SheetHeader>
                <div className="flex flex-col gap-6 pt-8">
                  {navLinks.map((link) => (
                    <Link 
                      key={link.href}
                      href={link.href} 
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={cn(
                        "flex items-center gap-4 text-lg font-medium p-4 rounded-2xl transition-colors",
                        pathname === link.href ? "bg-primary text-white" : "hover:bg-accent"
                      )}
                    >
                      <link.icon className="w-6 h-6" /> {link.label}
                    </Link>
                  ))}
                  <div className="border-t pt-6 mt-4">
                     {user && (
                       <Link 
                         href="/admin" 
                         onClick={() => setIsMobileMenuOpen(false)}
                         className="flex items-center gap-4 text-lg font-medium p-4 rounded-2xl hover:bg-accent"
                       >
                         <LayoutDashboard className="w-6 h-6" /> Admin Dashboard
                       </Link>
                     )}
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
}