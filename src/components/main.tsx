"use client";

import { useEffect, useState } from 'react';
import type { UserProfile, MatchData } from '@/lib/types';
import { LoginForm } from '@/components/login-form';
import { Dashboard } from '@/components/dashboard';
import { Heart } from 'lucide-react';

export function Main() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [match, setMatch] = useState<MatchData | null | undefined>(undefined); // undefined: not checked, null: no match
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('userProfile');
      if (storedUser) {
        const parsedUser = JSON.parse(storedUser);
        // Basic validation
        if(parsedUser.id) {
          setUser(parsedUser);
          const storedMatch = localStorage.getItem(`userMatch_${parsedUser.id}`);
          if (storedMatch) {
            setMatch(JSON.parse(storedMatch));
          }
        } else {
            localStorage.removeItem('userProfile');
        }
      }
    } catch (error) {
      console.error("Failed to parse from localStorage", error);
      localStorage.removeItem('userProfile');
    }
    setIsLoading(false);
  }, []);

  const handleLogin = (loggedInUser: UserProfile) => {
    // Check if there's existing data for this user
    const storedUser = localStorage.getItem('userProfile');
    let finalUser = loggedInUser;

    if (storedUser) {
        try {
            const parsedUser = JSON.parse(storedUser);
            if(parsedUser.id === loggedInUser.id) {
                // User is logging back in, keep their profile data
                finalUser = parsedUser;
            }
        } catch(e) {
            console.error("Error parsing existing user profile", e);
        }
    }
    
    setUser(finalUser);
    localStorage.setItem('userProfile', JSON.stringify(finalUser));

    // Load their specific match data
    const storedMatch = localStorage.getItem(`userMatch_${finalUser.id}`);
    if (storedMatch) {
      try {
        setMatch(JSON.parse(storedMatch));
      } catch(e) {
        console.error("Error parsing existing match data", e)
        setMatch(undefined);
        localStorage.removeItem(`userMatch_${finalUser.id}`);
      }
    } else {
      setMatch(undefined);
    }
  };

  const handleProfileUpdate = (profile: UserProfile) => {
    setUser(profile);
    localStorage.setItem('userProfile', JSON.stringify(profile));
    setMatch(undefined); // Reset match status on profile update
    localStorage.removeItem(`userMatch_${profile.id}`);
  };
  
  const handleMatchFound = (matchData: MatchData | null) => {
    if(user){
        setMatch(matchData);
        localStorage.setItem(`userMatch_${user.id}`, JSON.stringify(matchData));
    }
  };

  const handleLogout = () => {
    if (user) {
        localStorage.removeItem(`userMatch_${user.id}`);
    }
    setUser(null);
    setMatch(undefined);
    // Don't remove userProfile on logout, so they can log back in
    // and find their existing profile.
    // localStorage.removeItem('userProfile');
  }

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 text-primary">
        <Heart className="w-16 h-16 animate-pulse" />
        <p className="font-headline text-lg">Loading your love story...</p>
      </div>
    );
  }

  if (!user) {
    return <LoginForm onLogin={handleLogin} />;
  }

  return <Dashboard user={user} match={match} onProfileUpdate={handleProfileUpdate} onMatchFound={handleMatchFound} onLogout={handleLogout} />;
}