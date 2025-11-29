
"use client";

import React from "react";
import { CodeBlock } from "@/components/code-block";

type CurlBlockProps = {
  polarity: number;
  molecularWeight: number;
  bindingEnergy: number;
  pauliZExpectationValues: string;
};

// NOTE: This is a placeholder URL. In a real production environment,
// this would be the URL of your deployed Firebase Cloud Function or other backend service.
const API_URL =
  "https://us-central1-YOUR_PROJECT.cloudfunctions.net/predictDrugAPI";

export function CurlBlock({
  polarity,
  molecularWeight,
  bindingEnergy,
  pauliZExpectationValues,
}: CurlBlockProps) {
  const curlCommand = `
curl -X POST "${API_URL}" \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -d '{
    "data": {
      "polarity": ${polarity.toFixed(1)},
      "molecularWeight": ${molecularWeight.toFixed(1)},
      "bindingEnergy": ${bindingEnergy.toFixed(1)},
      "pauliZExpectationValues": ${pauliZExpectationValues}
    }
  }'
  `.trim();

  return <CodeBlock code={curlCommand} />;
}
