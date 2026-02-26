'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Lock, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function AdminLoginPage() {
  const [pass, setPass] = useState('');
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pass === 'admin123') {
      router.push('/admin');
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
              <Lock className="w-8 h-8" />
            </div>
            <CardTitle className="text-3xl font-bold font-headline">Admin Access</CardTitle>
            <CardDescription>Secure login for Yoga With Disha administrators</CardDescription>
          </CardHeader>
          <CardContent className="px-8 pb-10">
            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email">Admin Email</Label>
                <Input id="email" type="email" placeholder="admin@yogawithdisha.com" className="rounded-xl h-12" defaultValue="admin@yogawithdisha.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Security Key</Label>
                <Input 
                  id="password" 
                  type="password" 
                  placeholder="Enter access code" 
                  className="rounded-xl h-12"
                  value={pass}
                  onChange={(e) => setPass(e.target.value)}
                />
              </div>
              <Button type="submit" className="w-full h-12 rounded-xl text-lg font-bold shadow-lg hover:shadow-xl transition-all">
                Access Dashboard
              </Button>
            </form>
          </CardContent>
        </Card>
        
        <p className="text-center text-xs text-muted-foreground">
          Protected by Yoga With Disha security systems. Unauthorized access is strictly prohibited.
        </p>
      </div>
    </div>
  );
}