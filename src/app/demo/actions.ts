"use server";

import { z } from "zod";
import {
  predictDrugActivity,
  type DrugActivityInput,
  type DrugActivityOutput,
} from "@/ai/flows/drug-activity-prediction";

const schema = z.object({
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
  const validatedFields = schema.safeParse({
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
