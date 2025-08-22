"use client";

import type { UserProfile, MatchData } from '@/lib/types';
import { ProfileForm } from '@/components/profile-form';
import { MatchDisplay } from '@/components/match-display';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { findMatchAction, logoutAction } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Heart, Loader2, LogOut, Sparkles } from 'lucide-react';

interface DashboardProps {
  user: UserProfile;
  match: MatchData | null | undefined;
  onProfileUpdate: (profile: UserProfile) => void;
  onMatchFound: (match: MatchData | null) => void;
  onLogout: () => void;
}

export function Dashboard({ user, match, onProfileUpdate, onMatchFound, onLogout }: DashboardProps) {
  const [isMatching, setIsMatching] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const { toast } = useToast();
  
  const isProfileComplete = user.name && user.about;

  const handleRevealMatch = async () => {
    setIsMatching(true);
    const result = await findMatchAction(user);
    if (result.success) {
      onMatchFound(result.data || null);
      if (!result.data) {
        toast({
          title: "No match this week!",
          description: "Don't worry, there's always next Monday! Try updating your profile to improve your chances.",
        })
      }
    } else {
      toast({
        title: 'Oh no!',
        description: result.error,
        variant: 'destructive',
      });
    }
    setIsMatching(false);
  };

  const handleLogout = async () => {
    setIsLoggingOut(true);
    await logoutAction();
    onLogout();
    setIsLoggingOut(false);
  }

  if (!isProfileComplete) {
    return <ProfileForm user={user} onProfileUpdate={onProfileUpdate} />;
  }

  return (
    <div className="w-full max-w-2xl text-center flex flex-col items-center gap-8 animate-bounce-in relative">
        <div className="absolute top-0 right-0">
            <Button variant="ghost" onClick={handleLogout} className="rounded-full" disabled={isLoggingOut}>
                {isLoggingOut ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <LogOut className="mr-2 h-4 w-4" />}
                Logout
            </Button>
        </div>
        <div className="space-y-2 mt-12 sm:mt-0">
            <h1 className="font-headline text-4xl font-black">Welcome, {user.pseudoname}!</h1>
            <p className="text-muted-foreground">Your profile is all set. Get ready for MatchMaker Monday!</p>
        </div>
        
        {match !== undefined ? (
            <MatchDisplay match={match} currentUser={user} />
        ) : (
            <Card className="w-full p-6 sm:p-8 shadow-lg border-2">
                <CardHeader>
                    <div className="mx-auto bg-secondary rounded-full p-4 w-fit mb-4 animate-pulse">
                        <Sparkles className="w-10 h-10 text-primary" />
                    </div>
                    <CardTitle className="font-headline text-2xl font-bold">Awaiting the big reveal...</CardTitle>
                    <CardDescription>
                        Matches are made every Sunday. Click the button below when you're ready!
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Button onClick={handleRevealMatch} disabled={isMatching} className="w-full max-w-xs mx-auto bg-accent hover:bg-accent/90 text-accent-foreground font-bold text-lg h-14 shadow-lg transform hover:scale-105 transition-transform">
                        {isMatching ? (
                            <>
                                <Loader2 className="mr-2 h-6 w-6 animate-spin" />
                                Finding your match...
                            </>
                        ) : (
                             <>
                                <Heart className="mr-2 h-6 w-6" />
                                Reveal My Match!
                             </>
                        )}
                    </Button>
                </CardContent>
            </Card>
        )}
    </div>
  );
}