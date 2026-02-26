'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Lock, ArrowLeft, Loader2, UserPlus, LogIn } from 'lucide-react';
import Link from 'next/link';
import { useAuth } from '@/firebase';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { useToast } from '@/hooks/use-toast';

export default function AdminLoginPage() {
  const [email, setEmail] = useState('dishagiri2006@gmail.com');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSignUpMode, setIsSignUpMode] = useState(false);
  const router = useRouter();
  const auth = useAuth();
  const { toast } = useToast();

  const handleAuthAction = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password || password.length < 6) {
      toast({ 
        title: "Invalid Password", 
        description: "Password must be at least 6 characters.", 
        variant: "destructive" 
      });
      return;
    }

    setIsLoading(true);
    try {
      if (isSignUpMode) {
        await createUserWithEmailAndPassword(auth, email, password);
        toast({ 
          title: "Account Created!", 
          description: "Welcome, Disha. You are now logged in.",
        });
      } else {
        await signInWithEmailAndPassword(auth, email, password);
        toast({ 
          title: "Welcome back, Disha!", 
          description: "Access granted to admin dashboard.",
        });
      }
      router.push('/admin');
    } catch (err: any) {
      console.error(err);
      let message = "Invalid credentials. Please try again.";
      if (err.code === 'auth/user-not-found' || err.code === 'auth/wrong-password' || err.code === 'auth/invalid-credential') {
        message = "Incorrect email or security key.";
      } else if (err.code === 'auth/email-already-in-use') {
        message = "This admin email is already registered. Try logging in instead.";
      } else if (err.code === 'auth/weak-password') {
        message = "Password is too weak.";
      }
      
      toast({ 
        title: isSignUpMode ? "Registration Failed" : "Login Failed", 
        description: message, 
        variant: "destructive" 
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="w-full max-w-md space-y-8">
        <Link href="/" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
          <ArrowLeft className="mr-2 w-4 h-4" /> Back to App
        </Link>
        
        <Card className="border-none shadow-2xl rounded-3xl overflow-hidden">
          <CardHeader className="space-y-2 text-center pb-8 pt-10">
            <div className="mx-auto w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-2">
              {isSignUpMode ? <UserPlus className="w-8 h-8" /> : <Lock className="w-8 h-8" />}
            </div>
            <CardTitle className="text-3xl font-bold font-headline text-foreground">
              {isSignUpMode ? "Admin Registration" : "Admin Access"}
            </CardTitle>
            <CardDescription>
              {isSignUpMode 
                ? "Create your admin credentials for Yoga With Disha" 
                : "Secure login for Yoga With Disha administrators"}
            </CardDescription>
          </CardHeader>
          <CardContent className="px-8 pb-10">
            <form onSubmit={handleAuthAction} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email">Admin Email</Label>
                <Input 
                  id="email" 
                  type="email" 
                  placeholder="dishagiri2006@gmail.com" 
                  className="rounded-xl h-12" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Security Key (Password)</Label>
                <Input 
                  id="password" 
                  type="password" 
                  placeholder="Minimum 6 characters" 
                  className="rounded-xl h-12"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              <Button type="submit" disabled={isLoading} className="w-full h-12 rounded-xl text-lg font-bold shadow-lg hover:shadow-xl transition-all">
                {isLoading ? (
                  <Loader2 className="w-5 h-5 animate-spin mr-2" />
                ) : isSignUpMode ? (
                  <><UserPlus className="w-5 h-5 mr-2" /> Create Account</>
                ) : (
                  <><LogIn className="w-5 h-5 mr-2" /> Access Dashboard</>
                )}
              </Button>
              
              <div className="text-center pt-2">
                <Button 
                  type="button" 
                  variant="ghost" 
                  className="text-sm text-primary hover:bg-transparent hover:underline"
                  onClick={() => setIsSignUpMode(!isSignUpMode)}
                >
                  {isSignUpMode ? "Already have an account? Log In" : "Need to register? Sign Up"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
        
        <p className="text-center text-xs text-muted-foreground">
          Note: Your first admin account must be created manually or in the Firebase console.
        </p>
      </div>
    </div>
  );
}
