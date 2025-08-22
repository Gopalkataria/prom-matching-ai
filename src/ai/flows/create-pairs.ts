'use server';

/**
 * @fileOverview Creates meaningful user pairs based on the 'About' sections.
 *
 * - createPairs - A function that handles the pair creation process.
 * - CreatePairsInput - The input type for the createPairs function.
 * - CreatePairsOutput - The return type for the createPairs function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CreatePairsInputSchema = z.object({
  users: z.array(
    z.object({
      userId: z.string().describe('The unique identifier of the user.'),
      about: z.string().describe('The about section of the user.'),
      genderPreferences: z.string().describe('The gender preferences of the user.'),
    })
  ).describe('An array of users to match.'),
});
export type CreatePairsInput = z.infer<typeof CreatePairsInputSchema>;

const CreatePairsOutputSchema = z.array(
  z.object({
    user1Id: z.string().describe('The unique identifier of the first user in the pair.'),
    user2Id: z.string().describe('The unique identifier of the second user in the pair.'),
    compatibilityScore: z.number().describe('A score indicating the compatibility between the two users.'),
    dressCodeSuggestions: z.object({
        user1Suggestion: z.string().describe('AI dress code suggestion for user 1'),
        user2Suggestion: z.string().describe('AI dress code suggestion for user 2'),
    }).optional().describe('Personalized Dress code suggestion for both users')
  })
).describe('An array of user pairs with compatibility scores and dress code suggestions.');
export type CreatePairsOutput = z.infer<typeof CreatePairsOutputSchema>;

export async function createPairs(input: CreatePairsInput): Promise<CreatePairsOutput> {
  return createPairsFlow(input);
}

const pairMatchingPrompt = ai.definePrompt({
  name: 'pairMatchingPrompt',
  input: {schema: CreatePairsInputSchema},
  output: {schema: CreatePairsOutputSchema},
  prompt: `You are an AI matchmaker tasked with creating pairs of users based on their About sections and Gender preferences.

Given the following list of users, analyze their About sections to find meaningful matches.
Consider shared interests, complementary personalities, and the specified gender preferences of each user.

Return an array of user pairs, each including:
- user1Id: The unique identifier of the first user in the pair.
- user2Id: The unique identifier of the second user in the pair.
- compatibilityScore: A numerical score (0-1) indicating the compatibility between the two users based on the analysis of their About sections. 1 is perfectly compatible.
- dressCodeSuggestions: Suggest what to wear to both user1 and user2, the suggestion should be personalized based on the about section.

Users:{{#each users}}
UserId: {{this.userId}}
About: {{this.about}}
Gender Preferences: {{this.genderPreferences}}
{{/each}}

Output:`, 
});

const createPairsFlow = ai.defineFlow(
  {
    name: 'createPairsFlow',
    inputSchema: CreatePairsInputSchema,
    outputSchema: CreatePairsOutputSchema,
  },
  async input => {
    const {output} = await pairMatchingPrompt(input);
    return output!;
  }
);
