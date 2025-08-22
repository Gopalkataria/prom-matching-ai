"use client";

import type { MatchData, UserProfile } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Heart, Shirt, User, XCircle } from 'lucide-react';

interface MatchDisplayProps {
  match: MatchData | null;
  currentUser: UserProfile;
}

export function MatchDisplay({ match, currentUser }: MatchDisplayProps) {
    if (match === null) {
        return (
            <Card className="w-full animate-bounce-in text-center p-8 border-2">
                <CardHeader>
                    <div className="mx-auto bg-secondary rounded-full p-4 w-fit mb-4">
                        <XCircle className="w-10 h-10 text-muted-foreground" />
                    </div>
                    <CardTitle className="font-headline text-2xl font-bold">No Match This Week</CardTitle>
                    <CardDescription>
                        Sometimes the stars don't align, and that's okay! Try updating your "About You" section for better luck next Monday.
                    </CardDescription>
                </CardHeader>
            </Card>
        )
    }

    return (
        <div className="w-full space-y-6 animate-bounce-in">
            <div className="text-center space-y-2">
                 <h2 className="font-headline text-3xl font-black tracking-tight">It's a Match!</h2>
                 <p className="text-muted-foreground">Congratulations, {currentUser.name}! We've found someone special for you.</p>
            </div>
           
            <Card className="w-full shadow-lg border-2">
                <CardHeader className="text-left">
                    <div className="flex flex-col sm:flex-row justify-between sm:items-start gap-4">
                        <div>
                            <CardTitle className="text-2xl font-bold text-primary-foreground flex items-center gap-2">
                                <User />
                                {match.partner.pseudoname}
                            </CardTitle>
                            <CardDescription>Here's a little about your match...</CardDescription>
                        </div>
                        <Badge variant="outline" className="flex-shrink-0 border-2 text-lg py-1.5 px-4 space-x-2 bg-secondary">
                           <Heart className="text-accent h-5 w-5" /> 
                           <span className="font-bold text-foreground">{(match.compatibilityScore * 100).toFixed(0)}%</span>
                           <span className="text-muted-foreground">Match</span>
                        </Badge>
                    </div>
                </CardHeader>
                <CardContent>
                    <p className="italic text-card-foreground/80 p-4 bg-secondary/50 rounded-lg">"{match.partner.about}"</p>
                </CardContent>
            </Card>

            <Card className="w-full shadow-lg border-2">
                <CardHeader className="text-left">
                     <CardTitle className="text-2xl font-bold text-primary-foreground flex items-center gap-2">
                        <Shirt />
                        Dress to Impress
                    </CardTitle>
                    <CardDescription>Our AI stylist has suggestions for your first meeting!</CardDescription>
                </CardHeader>
                <CardContent className="grid sm:grid-cols-2 gap-6 text-left">
                    <div className="space-y-2">
                        <h4 className="font-bold text-primary-foreground">For You ({currentUser.pseudoname})</h4>
                        <p className="text-sm text-card-foreground/90">{match.dressCodeSuggestions.userSuggestion}</p>
                    </div>
                    <Separator orientation="vertical" className="hidden sm:block h-auto" />
                    <Separator orientation="horizontal" className="sm:hidden" />
                    <div className="space-y-2">
                        <h4 className="font-bold text-primary-foreground">For Them ({match.partner.pseudoname})</h4>
                        <p className="text-sm text-card-foreground/90">{match.dressCodeSuggestions.partnerSuggestion}</p>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
