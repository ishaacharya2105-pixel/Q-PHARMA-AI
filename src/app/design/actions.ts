"use server";

import { z } from "zod";
import {
    designDrugForDisease,
    type DrugDesignOutput
} from "@/ai/flows/drug-design";

const drugDesignSchema = z.object({
  diseaseName: z.string().min(3, "Please enter a valid disease name."),
});

export type DrugDesignState = {
  data: DrugDesignOutput | null;
  error: string | null;
};

export async function getDrugDesignAction(
  prevState: DrugDesignState,
  formData: FormData
): Promise<DrugDesignState> {
  const validatedFields = drugDesignSchema.safeParse({
    diseaseName: formData.get("diseaseName"),
  });

  if (!validatedFields.success) {
    return { data: null, error: "Invalid disease name." };
  }

  try {
    const result = await designDrugForDisease({ diseaseName: validatedFields.data.diseaseName });
    return { data: result, error: null };
  } catch (e) {
    console.error(e);
    return { data: null, error: "Failed to generate drug candidate from the AI model." };
  }
}
