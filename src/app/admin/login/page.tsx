'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Lock, ArrowLeft, Loader2, UserPlus, LogIn, Info, AlertCircle } from 'lucide-react';
import Link from 'next/link';
import { useAuth } from '@/firebase';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { useToast } from '@/hooks/use-toast';

export default function AdminLoginPage() {
  const [email, setEmail] = useState('dishagiri2006@gmail.com');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSignUpMode, setIsSignUpMode] = useState(false);
  const [errorHint, setErrorHint] = useState<string | null>(null);
  const router = useRouter();
  const auth = useAuth();
  const { toast } = useToast();

  const handleAuthAction = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorHint(null);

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
      console.error("Auth Error:", err.code, err.message);
      let message = "An error occurred. Please try again.";
      
      if (err.code === 'auth/invalid-credential' || err.code === 'auth/user-not-found') {
        message = "No account found or incorrect credentials.";
        setErrorHint("If this is your first time, please click the 'Need to register?' link below to create your account first.");
      } else if (err.code === 'auth/wrong-password') {
        message = "Incorrect password. Please try again.";
      } else if (err.code === 'auth/email-already-in-use') {
        message = "This email is already registered. Try logging in instead.";
      }
      
      toast({ 
        title: isSignUpMode ? "Registration Failed" : "Access Denied", 
        description: message, 
        variant: "destructive" 
      });
    } finally {
      setIsLoading(false);
    }
  };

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
              {isSignUpMode 
                ? "Register your administrative credentials" 
                : "Enter your email and security key to continue"}
            </CardDescription>
          </CardHeader>
          <CardContent className="px-8 pb-10">
            {errorHint && (
              <div className="mb-6">
                <Alert variant="destructive" className="bg-red-50 border-red-200 text-red-800">
                  <AlertCircle className="h-4 w-4 text-red-600" />
                  <AlertTitle className="text-xs font-bold uppercase tracking-tight">Helpful Hint</AlertTitle>
                  <AlertDescription className="text-xs">
                    {errorHint}
                  </AlertDescription>
                </Alert>
              </div>
            )}

            {!errorHint && (
              <div className="mb-6">
                <Alert className="bg-primary/5 border-primary/20">
                  <Info className="h-4 w-4 text-primary" />
                  <AlertTitle className="text-xs font-bold uppercase tracking-tight">Setup Note</AlertTitle>
                  <AlertDescription className="text-xs text-muted-foreground">
                    If this is your first time, please use <strong>"Need to register?"</strong> below.
                  </AlertDescription>
                </Alert>
              </div>
            )}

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
                <Label htmlFor="password">Security Key</Label>
                <Input 
                  id="password" 
                  type="password" 
                  placeholder="At least 6 characters" 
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
                  <><UserPlus className="w-5 h-5 mr-2" /> Register Now</>
                ) : (
                  <><LogIn className="w-5 h-5 mr-2" /> Sign In</>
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
      </div>
    </div>
  );
}
