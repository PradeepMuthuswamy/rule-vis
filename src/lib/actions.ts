'use server';

import {
  simplifyComplexRules,
  type SimplifyComplexRulesOutput,
} from '@/ai/flows/simplify-complex-rules';

export async function generateVisualization(
  firestoreRules: string
): Promise<SimplifyComplexRulesOutput> {
  if (!firestoreRules) {
    throw new Error('Firestore rules cannot be empty.');
  }

  try {
    const simplified = await simplifyComplexRules({ firestoreRules });
    return simplified;
  } catch (e) {
    console.error('AI simplification failed:', e);
    throw new Error(
      'Failed to simplify rules using AI. Please check the input and try again.'
    );
  }
}
