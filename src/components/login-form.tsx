"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Heart } from 'lucide-react';
import { generatePseudoname } from '@/lib/mock-data';

interface LoginFormProps {
  onLogin: (id: string, pseudoname: string) => void;
}

export function LoginForm({ onLogin }: LoginFormProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username) {
        const pseudoname = generatePseudoname();
        onLogin(username, pseudoname);
    }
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
                            placeholder="e.g., rishabh.agrawal" 
                            required 
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="password">Password</Label>
                        <Input 
                            id="password" 
                            type="password" 
                            required 
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                </CardContent>
                <CardFooter>
                    <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-bold text-lg h-12 shadow-lg transform hover:scale-105 transition-transform">
                        Login & Get Matched
                    </Button>
                </CardFooter>
            </form>
        </Card>
    </div>
  );
}
