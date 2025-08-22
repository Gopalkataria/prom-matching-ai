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
      const storedMatch = localStorage.getItem('userMatch');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
      if (storedMatch) {
        setMatch(JSON.parse(storedMatch));
      }
    } catch (error) {
      console.error("Failed to parse from localStorage", error);
      localStorage.removeItem('userProfile');
      localStorage.removeItem('userMatch');
    }
    setIsLoading(false);
  }, []);

  const handleLogin = (id: string, pseudoname: string) => {
    const newUser: UserProfile = {
      id,
      pseudoname,
      name: '',
      about: '',
      genderPreference: 'Everyone',
    };
    setUser(newUser);
  };

  const handleProfileUpdate = (profile: UserProfile) => {
    setUser(profile);
    localStorage.setItem('userProfile', JSON.stringify(profile));
    setMatch(undefined);
    localStorage.removeItem('userMatch');
  };
  
  const handleMatchFound = (matchData: MatchData | null) => {
    setMatch(matchData);
    localStorage.setItem('userMatch', JSON.stringify(matchData));
  };

  const handleLogout = () => {
    setUser(null);
    setMatch(undefined);
    localStorage.removeItem('userProfile');
    localStorage.removeItem('userMatch');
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
