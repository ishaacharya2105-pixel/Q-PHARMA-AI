
"use client";

import React from "react";
import { CodeBlock } from "@/components/code-block";

type CurlBlockProps = {
  polarity: number;
  molecularWeight: number;
  bindingEnergy: number;
  pauliZExpectationValues: string;
};

export function CurlBlock({
  polarity,
  molecularWeight,
  bindingEnergy,
  pauliZExpectationValues,
}: CurlBlockProps) {
  const curlCommand = `
curl -X POST "/api/predict" \\
  -H "Content-Type: application/json" \\
  -d '{
    "polarity": ${polarity.toFixed(1)},
    "molecularWeight": ${molecularWeight.toFixed(1)},
    "bindingEnergy": ${bindingEnergy.toFixed(1)},
    "pauliZExpectationValues": "${pauliZExpectationValues}"
  }'
  `.trim();

  return <CodeBlock code={curlCommand} />;
}

    