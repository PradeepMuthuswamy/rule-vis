'use server';

/**
 * @fileOverview A flow to simplify complex Firestore rules for better visualization.
 *
 * - simplifyComplexRules - A function that takes complex Firestore rules and simplifies them.
 * - SimplifyComplexRulesInput - The input type for the simplifyComplexRules function.
 * - SimplifyComplexRulesOutput - The return type for the simplifyComplexRules function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SimplifyComplexRulesInputSchema = z.object({
  firestoreRules: z
    .string()
    .describe('The complex Firestore rules to be simplified.'),
});
export type SimplifyComplexRulesInput = z.infer<typeof SimplifyComplexRulesInputSchema>;

const SimplifyComplexRulesOutputSchema = z.object({
  simplifiedRules: z
    .string()
    .describe('The simplified Firestore rules for better visualization.'),
  explanation: z
    .string()
    .describe('An explanation of the simplifications made.'),
});
export type SimplifyComplexRulesOutput = z.infer<typeof SimplifyComplexRulesOutputSchema>;

export async function simplifyComplexRules(
  input: SimplifyComplexRulesInput
): Promise<SimplifyComplexRulesOutput> {
  return simplifyComplexRulesFlow(input);
}

const simplifyComplexRulesPrompt = ai.definePrompt({
  name: 'simplifyComplexRulesPrompt',
  input: {schema: SimplifyComplexRulesInputSchema},
  output: {schema: SimplifyComplexRulesOutputSchema},
  prompt: `You are an expert in simplifying Firestore rules for visualization.
  Your goal is to take the complex Firestore rules provided and simplify them
  in a way that maintains the original intent but makes them easier to understand
  when visualized as a graph.

  Provide a simplified version of the rules and an explanation of the simplifications you made.

  Original Rules:
  {{firestoreRules}}`,
});

const simplifyComplexRulesFlow = ai.defineFlow(
  {
    name: 'simplifyComplexRulesFlow',
    inputSchema: SimplifyComplexRulesInputSchema,
    outputSchema: SimplifyComplexRulesOutputSchema,
  },
  async input => {
    const {output} = await simplifyComplexRulesPrompt(input);
    return output!;
  }
);
