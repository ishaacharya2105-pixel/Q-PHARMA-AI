'use server';

/**
 * @fileOverview Drug activity prediction flow.
 *
 * - predictDrugActivity - A function that predicts drug activity level based on molecular descriptors.
 * - DrugActivityInput - The input type for the predictDrugActivity function.
 * - DrugActivityOutput - The return type for the predictDrugActivity function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DrugActivityInputSchema = z.object({
  polarity: z.number().describe('Polarity of the molecule.'),
  molecularWeight: z.number().describe('Molecular weight of the molecule.'),
  bindingEnergy: z.number().describe('Binding energy of the molecule.'),
  pauliZExpectationValues: z
    .string()
    .describe(
      'Real-time graph of the circuit’s output in the form of Pauli-Z expectation values.'
    ),
});
export type DrugActivityInput = z.infer<typeof DrugActivityInputSchema>;

const DrugActivityOutputSchema = z.object({
  activityLevel: z
    .enum(['High', 'Medium', 'Low'])
    .describe('Predicted drug activity level (High, Medium, or Low).'),
  reasoning: z
    .string()
    .describe('Explanation of why the model predicted the given activity level.'),
});
export type DrugActivityOutput = z.infer<typeof DrugActivityOutputSchema>;

export async function predictDrugActivity(
  input: DrugActivityInput
): Promise<DrugActivityOutput> {
  return predictDrugActivityFlow(input);
}

const prompt = ai.definePrompt({
  name: 'drugActivityPrompt',
  input: {schema: DrugActivityInputSchema},
  output: {schema: DrugActivityOutputSchema},
  prompt: `You are an AI model analyzing the output of a quantum circuit to predict the activity level of a drug.

  Based on the following molecular descriptors and the circuit's output (Pauli-Z expectation values), determine the drug's potential activity level (High, Medium, or Low).

  Molecular Descriptors:
  - Polarity: {{{polarity}}}
  - Molecular Weight: {{{molecularWeight}}}
  - Binding Energy: {{{bindingEnergy}}}

  Circuit Output (Pauli-Z Expectation Values):
  {{{pauliZExpectationValues}}}

  Provide a prediction of the drug's activity level and explain your reasoning.

  Consider the relationships between the molecular descriptors and the circuit output to make your prediction.
  A higher binding energy and appropriate polarity and molecular weight which produces a high circuit output often correlates to high drug activity.
`,
});

const predictDrugActivityFlow = ai.defineFlow(
  {
    name: 'predictDrugActivityFlow',
    inputSchema: DrugActivityInputSchema,
    outputSchema: DrugActivityOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
