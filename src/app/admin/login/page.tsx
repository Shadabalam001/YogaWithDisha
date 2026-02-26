
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Lock, ArrowLeft, Loader2, UserPlus, Mail, AlertCircle } from 'lucide-react';
import Link from 'next/link';
import { useAuth } from '@/firebase';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
} from 'firebase/auth';
import { useToast } from '@/hooks/use-toast';

export default function AdminLoginPage() {
  const [email, setEmail] = useState('dishagiri2006@gmail.com');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSignUpMode, setIsSignUpMode] = useState(false);
  const [errorHint, setErrorHint] = useState<string | null>(null);
  const [isMounted, setIsMounted] = useState(false);
  
  const router = useRouter();
  const auth = useAuth();
  const { toast } = useToast();

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorHint(null);

    if (!password || password.length < 6) {
      toast({ title: "Invalid Password", description: "At least 6 characters.", variant: "destructive" });
      return;
    }

    setIsLoading(true);
    try {
      if (isSignUpMode) {
        await createUserWithEmailAndPassword(auth, email, password);
        toast({ title: "Account Created!", description: "Welcome, Disha." });
      } else {
        await signInWithEmailAndPassword(auth, email, password);
        toast({ title: "Welcome back!", description: "Access granted." });
      }
      router.push('/admin');
    } catch (err: any) {
      let message = "An error occurred.";
      if (err.code === 'auth/invalid-credential' || err.code === 'auth/user-not-found' || err.code === 'auth/wrong-password') {
        message = "Incorrect credentials.";
        setErrorHint("If first time, use 'Sign Up' mode to create your account.");
      }
      toast({ title: "Access Denied", description: message, variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  };

  if (!isMounted) return null;

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4 py-12">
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
              {isSignUpMode ? "Create Admin" : "Admin Login"}
            </CardTitle>
            <CardDescription>
              {isSignUpMode ? "Register your administrative credentials" : "Enter email and security key"}
            </CardDescription>
          </CardHeader>
          <CardContent className="px-8 pb-10">
            {errorHint && (
              <div className="mb-6">
                <Alert variant="destructive" className="bg-red-50 border-red-200 text-red-800">
                  <AlertCircle className="h-4 w-4 text-red-600" />
                  <AlertTitle className="text-xs font-bold uppercase tracking-widest">Guidance</AlertTitle>
                  <AlertDescription className="text-xs">{errorHint}</AlertDescription>
                </Alert>
              </div>
            )}

            <form onSubmit={handleEmailAuth} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input 
                    id="email" 
                    type="email" 
                    value={email} 
                    onChange={(e) => setEmail(e.target.value)} 
                    className="pl-10 rounded-xl h-12" 
                    required 
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Security Key</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input 
                    id="password" 
                    type="password" 
                    value={password} 
                    onChange={(e) => setPassword(e.target.value)} 
                    className="pl-10 rounded-xl h-12" 
                    required 
                  />
                </div>
              </div>
              
              <Button type="submit" disabled={isLoading} className="w-full h-12 rounded-xl text-lg font-bold shadow-lg">
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : (isSignUpMode ? "Register" : "Sign In")}
              </Button>
            </form>
            
            <div className="flex flex-col gap-2 text-center pt-6 border-t mt-6">
              <Button 
                type="button" 
                variant="ghost" 
                className="text-sm text-muted-foreground" 
                onClick={() => {
                  setIsSignUpMode(!isSignUpMode);
                  setErrorHint(null);
                }}
              >
                {isSignUpMode ? "Already have an account? Log In" : "Need an account? Register as Admin"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
