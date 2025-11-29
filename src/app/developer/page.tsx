"use client";

import { useState, useActionState, useMemo, useEffect } from "react";
import { Loader2, Terminal, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { getPrediction, type PredictionState } from "@/app/demo/actions";
import { CodeBlock } from "@/components/code-block";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const initialState: PredictionState = { data: null, error: null };

export default function DeveloperPage() {
  const [formValues, setFormValues] = useState({
    polarity: 75.5,
    molecularWeight: 450.2,
    bindingEnergy: -12.5,
  });

  const [state, formAction, isPending] = useActionState(
    getPrediction,
    initialState
  );

  const [pauliZ, setPauliZ] = useState<string>("[]");
  useEffect(() => {
    const data = [];
    for (let i = 0; i < 10; i++) {
      const base = Math.sin((i * formValues.polarity) / 50);
      const noise = (Math.random() - 0.5) * 0.2;
      const weightEffect = 1 - formValues.molecularWeight / 1000;
      const energyEffect = 1 + formValues.bindingEnergy / 10;
      data.push(
        parseFloat((base * weightEffect * energyEffect + noise).toFixed(4))
      );
    }
    setPauliZ(JSON.stringify(data));
  }, [formValues]);

  const curlCommand = useMemo(() => {
    const API_URL =
      "https://us-central1-YOUR_PROJECT_ID.cloudfunctions.net/predictDrugActivityFlow";
    const requestBody = {
      ...formValues,
      pauliZExpectationValues: pauliZ,
    };
    return `curl -X POST "${API_URL}" \\
-H "Content-Type: application/json" \\
-H "Authorization: Bearer YOUR_API_KEY" \\
-d '${JSON.stringify(
      { data: requestBody },
      null,
      2
    )}'`;
  }, [formValues, pauliZ]);

  const handleSliderChange =
    (name: keyof typeof formValues) => (value: number[]) => {
      setFormValues((prev) => ({ ...prev, [name]: value[0] }));
    };

  return (
    <div className="container py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight text-primary sm:text-5xl">
          Interactive API Explorer
        </h1>
        <p className="mt-3 max-w-2xl mx-auto text-xl text-foreground/80 sm:mt-4">
          Test the quantum prediction model in real-time. Adjust the
          parameters and see the API response.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-start">
        <Card>
          <CardHeader>
            <CardTitle>API Request</CardTitle>
            <CardDescription>
              Adjust the input parameters and submit to the model.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form action={formAction} className="space-y-8">
              <input
                type="hidden"
                name="pauliZExpectationValues"
                value={pauliZ}
              />
              <input
                type="hidden"
                name="polarity"
                value={formValues.polarity}
              />
              <input
                type="hidden"
                name="molecularWeight"
                value={formValues.molecularWeight}
              />
              <input
                type="hidden"
                name="bindingEnergy"
                value={formValues.bindingEnergy}
              />

              <div className="space-y-4">
                <Label htmlFor="polarity">
                  Polarity: {formValues.polarity.toFixed(2)}
                </Label>
                <Slider
                  id="polarity"
                  min={0}
                  max={100}
                  step={0.1}
                  value={[formValues.polarity]}
                  onValueChange={handleSliderChange("polarity")}
                  disabled={isPending}
                />
              </div>

              <div className="space-y-4">
                <Label htmlFor="molecularWeight">
                  Molecular Weight: {formValues.molecularWeight.toFixed(2)} Da
                </Label>
                <Slider
                  id="molecularWeight"
                  min={100}
                  max={1000}
                  step={0.1}
                  value={[formValues.molecularWeight]}
                  onValueChange={handleSliderChange("molecularWeight")}
                  disabled={isPending}
                />
              </div>

              <div className="space-y-4">
                <Label htmlFor="bindingEnergy">
                  Binding Energy: {formValues.bindingEnergy.toFixed(2)} kcal/mol
                </Label>
                <Slider
                  id="bindingEnergy"
                  min={-20}
                  max={0}
                  step={0.1}
                  value={[formValues.bindingEnergy]}
                  onValueChange={handleSliderChange("bindingEnergy")}
                  disabled={isPending}
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
                disabled={isPending}
              >
                {isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Executing...
                  </>
                ) : (
                  "Execute API Call"
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Example cURL Request</CardTitle>
            </CardHeader>
            <CardContent>
              <Alert className="mb-4 bg-blue-950/20 border-blue-500/30">
                <Info className="h-4 w-4 text-primary" />
                <AlertTitle>Find your API Endpoint</AlertTitle>
                <AlertDescription>
                  <p className="mb-2">
                    To test with cURL, you need your unique Firebase Function
                    URL.
                  </p>
                  <ol className="list-decimal pl-5 space-y-1 text-xs">
                    <li>
                      In your terminal, run the command:
                      <br />
                      <code className="font-mono text-xs bg-muted p-1 rounded-sm">
                        firebase functions:list
                      </code>
                    </li>
                    <li>Copy the URL for the 'predictDrugActivityFlow' function.</li>
                    <li>
                      Replace the placeholder URL in the command below.
                    </li>
                  </ol>
                </AlertDescription>
              </Alert>
              <CodeBlock code={curlCommand} />
            </CardContent>
          </Card>

          {(state.data || state.error || isPending) && (
            <Card>
              <CardHeader>
                <CardTitle>API Response</CardTitle>
                <CardDescription>
                  Live response from the model.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {isPending && (
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Awaiting response...</span>
                  </div>
                )}
                {state.error && (
                  <Alert variant="destructive">
                    <Terminal className="h-4 w-4" />
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>{state.error}</AlertDescription>
                  </Alert>
                )}
                {state.data && (
                  <CodeBlock code={JSON.stringify(state.data, null, 2)} />
                )}
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
