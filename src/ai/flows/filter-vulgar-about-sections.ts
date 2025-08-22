'use server';
/**
 * @fileOverview Filters vulgar or offensive content from user 'About' sections.
 *
 * - filterVulgarAboutSections - A function that filters the 'About' section for vulgarity.
 * - FilterVulgarAboutSectionsInput - The input type for the filterVulgarAboutSections function.
 * - FilterVulgarAboutSectionsOutput - The return type for the filterVulgarAboutSections function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FilterVulgarAboutSectionsInputSchema = z.object({
  about: z.string().describe('The user provided about section.'),
});
export type FilterVulgarAboutSectionsInput = z.infer<typeof FilterVulgarAboutSectionsInputSchema>;

const FilterVulgarAboutSectionsOutputSchema = z.object({
  isVulgar: z.boolean().describe('Whether the about section is vulgar or offensive.'),
  filteredAbout: z.string().describe('The filtered about section, or the original if not vulgar.'),
});
export type FilterVulgarAboutSectionsOutput = z.infer<typeof FilterVulgarAboutSectionsOutputSchema>;

export async function filterVulgarAboutSections(input: FilterVulgarAboutSectionsInput): Promise<FilterVulgarAboutSectionsOutput> {
  return filterVulgarAboutSectionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'filterVulgarAboutSectionsPrompt',
  input: {schema: FilterVulgarAboutSectionsInputSchema},
  output: {schema: FilterVulgarAboutSectionsOutputSchema},
  prompt: `You are a content moderation AI that filters vulgar or offensive content from user profiles.

You will receive the 'About' section of a user profile. Your task is to determine if the content is vulgar or offensive.
If it is, you should rewrite the content to remove the vulgarity while preserving the original meaning, and set isVulgar to true.
If it is not vulgar, set isVulgar to false, and return the original content in filteredAbout.

About section: {{{about}}}`,
});

const filterVulgarAboutSectionsFlow = ai.defineFlow(
  {
    name: 'filterVulgarAboutSectionsFlow',
    inputSchema: FilterVulgarAboutSectionsInputSchema,
    outputSchema: FilterVulgarAboutSectionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
