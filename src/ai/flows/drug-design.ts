'use server';

/**
 * @fileOverview A flow to generate a drug candidate from a disease name.
 *
 * - designDrugForDisease - A function that suggests a drug candidate for a given disease.
 * - DrugDesignInput - The input type for the designDrugForDisease function.
 * - DrugDesignOutput - The return type for the designDrugForDisease function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const DrugDesignInputSchema = z.object({
  diseaseName: z.string().describe('The name of the disease to target.'),
});
export type DrugDesignInput = z.infer<typeof DrugDesignInputSchema>;

const DrugDesignOutputSchema = z.object({
  generatedDrugName: z.string().describe('A plausible, novel name for the generated drug candidate.'),
  targetProtein: z.string().describe('The biological target protein for the drug (e.g., a specific receptor or enzyme).'),
  mechanism: z.string().describe('A brief explanation of how the drug is proposed to work against the disease.'),
  polarity: z.number().describe('The suggested polarity (logP) for the drug candidate.'),
  molecularWeight: z.number().describe('The suggested molecular weight (in Daltons) for the drug candidate.'),
  bindingEnergy: z.number().describe('The estimated binding energy (in kcal/mol) for the drug candidate, which should be a negative value.'),
});
export type DrugDesignOutput = z.infer<typeof DrugDesignOutputSchema>;

const prompt = ai.definePrompt({
  name: 'drugDesignPrompt',
  input: { schema: DrugDesignInputSchema },
  output: { schema: DrugDesignOutputSchema },
  prompt: `You are an expert medicinal chemist. Given a disease name, your task is to propose a novel, hypothetical drug candidate.

Disease to target: {{{diseaseName}}}

Generate a plausible drug candidate with the following properties:
1.  **Generated Drug Name**: A creative but scientific-sounding name for the new drug. Do not use existing drug names.
2.  **Target Protein**: A valid biological target associated with the disease.
3.  **Mechanism**: A concise, one-sentence explanation of the drug's proposed mechanism of action.
4.  **Molecular Properties**: Generate realistic values for polarity (logP, typically between -2 and 7), molecular weight (typically between 200 and 600 Da), and a strong, negative binding energy (typically between -7 and -14 kcal/mol).

Return only the structured data as requested.`,
});


const designDrugFlow = ai.defineFlow(
  {
    name: 'designDrugFlow',
    inputSchema: DrugDesignInputSchema,
    outputSchema: DrugDesignOutputSchema,
  },
  async ({ diseaseName }) => {
    const { output } = await prompt({ diseaseName });
    return output!;
  }
);


export async function designDrugForDisease(input: DrugDesignInput): Promise<DrugDesignOutput> {
    return designDrugFlow(input);
}
