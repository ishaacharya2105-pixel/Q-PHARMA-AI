"use server";

import { z } from "zod";
import {
  predictDrugActivity,
  type DrugActivityInput,
  type DrugActivityOutput,
} from "@/ai/flows/drug-activity-prediction";
import { getDrugInfo, DrugInfoOutput } from "@/ai/flows/drug-info";

const predictionSchema = z.object({
  polarity: z.number(),
  molecularWeight: z.number(),
  bindingEnergy: z.number(),
  pauliZExpectationValues: z.string(),
});

export type PredictionState = {
  data: DrugActivityOutput | null;
  error: string | null;
};

export async function getPrediction(
  prevState: PredictionState,
  formData: FormData
): Promise<PredictionState> {
  const validatedFields = predictionSchema.safeParse({
    polarity: parseFloat(formData.get("polarity") as string),
    molecularWeight: parseFloat(formData.get("molecularWeight") as string),
    bindingEnergy: parseFloat(formData.get("bindingEnergy") as string),
    pauliZExpectationValues: formData.get("pauliZExpectationValues") as string,
  });

  if (!validatedFields.success) {
    return {
      data: null,
      error: "Invalid input data. Please check your values.",
    };
  }

  try {
    const result = await predictDrugActivity(
      validatedFields.data as DrugActivityInput
    );
    return {
      data: result,
      error: null,
    };
  } catch (e) {
    console.error(e);
    return {
      data: null,
      error: "Failed to get prediction from the AI model. Please try again.",
    };
  }
}

const drugInfoSchema = z.object({
  drugName: z.string(),
});

export type DrugInfoState = {
  data: DrugInfoOutput | null;
  error: string | null;
};

export async function getDrugInfoAction(
  prevState: DrugInfoState,
  formData: FormData
): Promise<DrugInfoState> {
  const validatedFields = drugInfoSchema.safeParse({
    drugName: formData.get("drugName"),
  });

  if (!validatedFields.success) {
    return { data: null, error: "Invalid drug name." };
  }

  try {
    const result = await getDrugInfo({ drugName: validatedFields.data.drugName });
    if (!result.smiles) {
        return { data: null, error: `Could not find information for "${validatedFields.data.drugName}". Please check the name.` };
    }
    return { data: result, error: null };
  } catch (e) {
    console.error(e);
    return { data: null, error: "Failed to fetch drug information." };
  }
}
