'use server';

/**
 * @fileOverview An AI agent for generating dress code suggestions for matched users.
 *
 * - generateDressCode - A function that generates dress code suggestions.
 * - GenerateDressCodeInput - The input type for the generateDressCode function.
 * - GenerateDressCodeOutput - The return type for the generateDressCode function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateDressCodeInputSchema = z.object({
  userAbout: z.string().describe('The about section of the user.'),
  partnerAbout: z.string().describe('The about section of the matched partner.'),
  userPreferences: z.string().describe('The gender preferences of the user.'),
  partnerPreferences: z.string().describe('The gender preferences of the matched partner.'),
});
export type GenerateDressCodeInput = z.infer<typeof GenerateDressCodeInputSchema>;

const GenerateDressCodeOutputSchema = z.object({
  dressCodeSuggestion: z.string().describe('The suggested dress code for both users, considering their preferences and about sections.'),
});
export type GenerateDressCodeOutput = z.infer<typeof GenerateDressCodeOutputSchema>;

export async function generateDressCode(input: GenerateDressCodeInput): Promise<GenerateDressCodeOutput> {
  return generateDressCodeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateDressCodePrompt',
  input: {schema: GenerateDressCodeInputSchema},
  output: {schema: GenerateDressCodeOutputSchema},
  prompt: `You are a professional stylist. Given the about sections and gender preferences of two matched users, suggest an appropriate and personalized dress code for their event.

User About: {{{userAbout}}}
Partner About: {{{partnerAbout}}}
User Preferences: {{{userPreferences}}}
Partner Preferences: {{{partnerPreferences}}}

Suggest a dress code that considers both users' styles and preferences, providing a detailed suggestion for both users.
`,
});

const generateDressCodeFlow = ai.defineFlow(
  {
    name: 'generateDressCodeFlow',
    inputSchema: GenerateDressCodeInputSchema,
    outputSchema: GenerateDressCodeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
