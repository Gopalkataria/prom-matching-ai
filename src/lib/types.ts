export type UserProfile = {
  id: string; // From CAS login
  pseudoname: string;
  name: string;
  about: string;
  genderPreference: 'Men' | 'Women' | 'Everyone';
};

export type MatchData = {
  partner: Pick<UserProfile, 'pseudoname' | 'about'>;
  compatibilityScore: number;
  dressCodeSuggestions: {
      userSuggestion: string;
      partnerSuggestion: string;
  };
};
