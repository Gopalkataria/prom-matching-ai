"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Heart, Loader2 } from 'lucide-react';
import { loginAction } from '@/app/actions';
import type { UserProfile } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';


interface LoginFormProps {
  onLogin: (user: UserProfile) => void;
}

export function LoginForm({ onLogin }: LoginFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    const formData = new FormData(e.currentTarget);
    const result = await loginAction(formData);

    if (result.success && result.user) {
      onLogin(result.user);
    } else {
      toast({
        title: 'Login Failed',
        description: result.error || 'An unknown error occurred.',
        variant: 'destructive',
      });
    }
    setIsLoading(false);
  };

  return (
    <div className="w-full max-w-md animate-bounce-in">
        <Card className="shadow-2xl shadow-primary/10 border-2">
            <CardHeader className="text-center">
                <div className="mx-auto bg-primary rounded-full p-3 w-fit mb-4">
                    <Heart className="w-8 h-8 text-primary-foreground" />
                </div>
                <CardTitle className="font-headline text-3xl font-black">MatchMaker Monday</CardTitle>
                <CardDescription>Login with your IIITH CAS to find your spark!</CardDescription>
            </CardHeader>
            <form onSubmit={handleSubmit}>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="username">CAS Username</Label>
                        <Input 
                            id="username" 
                            name="username"
                            placeholder="e.g., rishabh.agrawal" 
                            required 
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="password">Password</Label>
                        <Input 
                            id="password" 
                            name="password"
                            type="password" 
                            required 
                        />
                    </div>
                </CardContent>
                <CardFooter>
                    <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-bold text-lg h-12 shadow-lg transform hover:scale-105 transition-transform" disabled={isLoading}>
                        {isLoading ? (
                            <>
                                <Loader2 className="mr-2 h-6 w-6 animate-spin" />
                                Authenticating...
                            </>
                        ) : (
                            "Login & Get Matched"
                        )}
                    </Button>
                </CardFooter>
            </form>
        </Card>
    </div>
  );
}