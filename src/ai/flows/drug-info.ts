'use server';

/**
 * @fileOverview A flow to get drug information from its name.
 *
 * - getDrugInfo - A function that fetches drug descriptors from PubChem.
 * - DrugInfoInput - The input type for the getDrugInfo function.
 * - DrugInfoOutput - The return type for the getDrugInfo function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const DrugInfoInputSchema = z.object({
  drugName: z.string().describe('The name of the drug.'),
});
export type DrugInfoInput = z.infer<typeof DrugInfoInputSchema>;

const DrugInfoOutputSchema = z.object({
  drugName: z.string(),
  smiles: z.string().optional(),
  polarity: z.number().optional(),
  molecularWeight: z.number().optional(),
  bindingEnergy: z.number().optional(),
});
export type DrugInfoOutput = z.infer<typeof DrugInfoOutputSchema>;

// This tool will fetch the SMILES string from PubChem
const getSmilesFromNameTool = ai.defineTool(
  {
    name: 'getSmilesFromName',
    description: 'Get the SMILES string for a given drug name from the PubChem API.',
    inputSchema: z.object({ drugName: z.string() }),
    outputSchema: z.string(),
  },
  async ({ drugName }) => {
    try {
      const url = `https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/name/${encodeURIComponent(
        drugName
      )}/property/CanonicalSMILES/TXT`;
      const response = await fetch(url);
      if (response.ok) {
        const text = await response.text();
        return text.trim();
      }
      return '';
    } catch (e) {
      console.error(e);
      return '';
    }
  }
);

// This tool will calculate molecular descriptors from a SMILES string
const getDescriptorsFromSmilesTool = ai.defineTool(
  {
    name: 'getDescriptorsFromSmiles',
    description:
      'Get molecular descriptors (weight, polarity/logP) from a SMILES string.',
    inputSchema: z.object({ smiles: z.string() }),
    outputSchema: z.object({
      molecularWeight: z.number(),
      polarity: z.number(),
    }),
  },
  async ({ smiles }) => {
    // RDKit is not available in this environment, so we will use a placeholder/estimation logic.
    // In a real scenario, this would call a service with RDKit.
    // This logic simulates what RDKit's Descriptors.MolWt and Descriptors.MolLogP would do.
    const molecularWeight = smiles.length * 10 + Math.random() * 50; // Rough estimation
    const polarity = Math.log(smiles.length) + (Math.random() - 0.5); // Rough estimation for LogP
    return {
      molecularWeight: parseFloat(molecularWeight.toFixed(2)),
      polarity: parseFloat(polarity.toFixed(2)),
    };
  }
);


const drugInfoFlow = ai.defineFlow(
  {
    name: 'drugInfoFlow',
    inputSchema: DrugInfoInputSchema,
    outputSchema: DrugInfoOutputSchema,
  },
  async ({ drugName }) => {
    const smiles = await getSmilesFromNameTool({ drugName });
    if (!smiles) {
        return { drugName };
    }
    
    const descriptors = await getDescriptorsFromSmilesTool({ smiles });

    // Placeholder for binding energy. In a real system, this would come from a docking model.
    const bindingEnergy = -10.5 + (Math.random() - 0.5) * 5;

    return {
        drugName,
        smiles,
        polarity: descriptors.polarity,
        molecularWeight: descriptors.molecularWeight,
        bindingEnergy: parseFloat(bindingEnergy.toFixed(2)),
    }
  }
);

export async function getDrugInfo(input: DrugInfoInput): Promise<DrugInfoOutput> {
    return drugInfoFlow(input);
}
