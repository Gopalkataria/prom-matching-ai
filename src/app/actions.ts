'use server';

import { createPairs, CreatePairsInput } from '@/ai/flows/create-pairs';
import { filterVulgarAboutSections } from '@/ai/flows/filter-vulgar-about-sections';
import { mockUsers } from '@/lib/mock-data';
import type { UserProfile, MatchData } from '@/lib/types';
import { generatePseudoname } from '@/lib/mock-data';

export async function filterAboutAction(about: string) {
  try {
    const result = await filterVulgarAboutSections({ about });
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'Failed to filter content.' };
  }
}

export async function findMatchAction(currentUser: UserProfile): Promise<{ success: boolean; data?: MatchData | null, error?: string }> {
  try {
    const allUsers = [
      currentUser,
      ...mockUsers.filter((u) => u.id !== currentUser.id),
    ];

    const input: CreatePairsInput = {
      users: allUsers.map((u) => ({
        userId: u.id,
        about: u.about,
        genderPreferences: u.genderPreference,
      })),
    };

    const pairs = await createPairs(input);
    
    const userPair = pairs.find(
      (p) => p.user1Id === currentUser.id || p.user2Id === currentUser.id
    );

    if (!userPair) {
      return { success: true, data: null }; // No match found
    }

    const partnerId = userPair.user1Id === currentUser.id ? userPair.user2Id : userPair.user1Id;
    const partnerProfile = allUsers.find((u) => u.id === partnerId);
    
    if (!partnerProfile || !userPair.dressCodeSuggestions) {
        return { success: false, error: 'Could not find complete partner profile.'}
    }

    const userIsUser1 = userPair.user1Id === currentUser.id;

    const matchData: MatchData = {
        partner: {
            pseudoname: partnerProfile.pseudoname,
            about: partnerProfile.about,
        },
        compatibilityScore: userPair.compatibilityScore,
        dressCodeSuggestions: {
            userSuggestion: userIsUser1 ? userPair.dressCodeSuggestions.user1Suggestion : userPair.dressCodeSuggestions.user2Suggestion,
            partnerSuggestion: userIsUser1 ? userPair.dressCodeSuggestions.user2Suggestion : userPair.dressCodeSuggestions.user1Suggestion,
        }
    };
    
    return { success: true, data: matchData };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'Failed to find a match.' };
  }
}

export async function loginAction(formData: FormData): Promise<{ success: boolean; user?: UserProfile; error?: string }> {
  const username = formData.get('username') as string;
  const password = formData.get('password') as string;

  if (!username || !password) {
    return { success: false, error: 'Username and password are required.' };
  }

  try {
    const response = await fetch('https://login.iiit.ac.in/cas/v1/tickets', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: `username=${encodeURIComponent(username)}&password=${encodeURIComponent(password)}`,
    });

    if (response.status === 201) {
      // For a real app, you would get user data from a database.
      // Here we'll just create a profile.
      const user: UserProfile = {
        id: username,
        pseudoname: generatePseudoname(),
        name: '',
        about: '',
        genderPreference: 'Everyone',
      };
      return { success: true, user };
    } else {
      const errorText = await response.text();
      return { success: false, error: `Authentication failed: ${errorText}` };
    }
  } catch (error) {
    console.error(error);
    return { success: false, error: 'An unexpected error occurred during login.' };
  }
}

export async function logoutAction() {
    // In a real app with server-side sessions, you'd invalidate the session here.
    // Since we are using client-side storage, this is a placeholder.
    return { success: true };
}