"use client";

import { useState, useActionState, useMemo, useEffect } from "react";
import { Loader2, Terminal, Info, Search } from "lucide-react";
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
import {
  getPrediction,
  type PredictionState,
  getDrugInfoAction,
  type DrugInfoState,
} from "@/app/demo/actions";
import { CodeBlock } from "@/components/code-block";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";

export default function DeveloperPage() {
  const { toast } = useToast();
  const [formValues, setFormValues] = useState({
    polarity: 75.5,
    molecularWeight: 450.2,
    bindingEnergy: -12.5,
  });

  const predictionInitialState: PredictionState = { data: null, error: null };
  const [predictionState, predictionAction, isPredictionPending] =
    useActionState(getPrediction, predictionInitialState);

  const drugInfoInitialState: DrugInfoState = { data: null, error: null };
  const [drugInfoState, drugInfoAction, isDrugInfoPending] = useActionState(
    getDrugInfoAction,
    drugInfoInitialState
  );

  useEffect(() => {
    if (drugInfoState.data) {
      setFormValues((prev) => ({
        ...prev,
        polarity: drugInfoState.data?.polarity ?? prev.polarity,
        molecularWeight:
          drugInfoState.data?.molecularWeight ?? prev.molecularWeight,
        bindingEnergy: drugInfoState.data?.bindingEnergy ?? prev.bindingEnergy,
      }));
    }
    if (drugInfoState.error) {
      toast({
        variant: "destructive",
        title: "Error fetching drug data",
        description: drugInfoState.error,
      });
    }
  }, [drugInfoState, toast]);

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

  const jsCommand = useMemo(() => {
    return `import { predictDrugActivity } from "@/ai/flows/drug-activity-prediction";

const result = await predictDrugActivity({
  polarity: ${formValues.polarity.toFixed(1)},
  molecularWeight: ${formValues.molecularWeight.toFixed(1)},
  bindingEnergy: ${formValues.bindingEnergy.toFixed(1)}
});

console.log(result);`;
  }, [formValues]);

  const handleSliderChange =
    (name: keyof typeof formValues) => (value: number[]) => {
      setFormValues((prev) => ({ ...prev, [name]: value[0] }));
    };

  const isPending = isPredictionPending || isDrugInfoPending;

  return (
    <div className="container py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight text-primary sm:text-5xl">
          Interactive API Explorer
        </h1>
        <p className="mt-3 max-w-2xl mx-auto text-xl text-foreground/80 sm:mt-4">
          Test the quantum drug-activity model in real time. Adjust the
          parameters or search for a drug name and see the prediction
          instantly.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-start">
        <Card>
          <CardHeader>
            <CardTitle>API Request</CardTitle>
            <CardDescription>
              Enter a drug name or adjust the molecular parameters below. The
              model will automatically calculate the prediction using the Genkit
              server action.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form action={drugInfoAction} className="flex gap-2 mb-6">
              <Input
                name="drugName"
                placeholder="e.g., Aspirin, Ibuprofen, Paracetamol"
                disabled={isPending}
              />
              <Button
                type="submit"
                variant="outline"
                size="icon"
                disabled={isPending}
              >
                {isDrugInfoPending ? (
                  <Loader2 className="animate-spin" />
                ) : (
                  <Search />
                )}
                <span className="sr-only">Search</span>
              </Button>
            </form>
            <form action={predictionAction} className="space-y-8">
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

              <div className="space-y-2 text-sm text-muted-foreground">
                <p>
                  These molecular parameters are generated from the drug you
                  enter, or you can modify them manually to explore how quantum
                  features change the prediction.
                </p>
              </div>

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
              <CardTitle>Example API Call (Genkit Server Action)</CardTitle>
            </CardHeader>
            <CardContent>
              <Alert className="mb-4 bg-blue-950/20 border-blue-500/30">
                <Info className="h-4 w-4 text-primary" />
                <AlertTitle>This is a Server Action</AlertTitle>
                <AlertDescription>
                  <p>
                    This application uses a Genkit Flow as a server-side action.
                    There is no external API URL or cURL endpoint. All
                    predictions are executed inside your Next.js backend.
                  </p>
                </AlertDescription>
              </Alert>
              <p className="text-sm text-muted-foreground mb-2">
                Use this code inside your Next.js app to call the model:
              </p>
              <CodeBlock code={jsCommand} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>API Response</CardTitle>
              <CardDescription>Live response from the model.</CardDescription>
            </CardHeader>
            <CardContent>
              {isPending && !predictionState.data && (
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Awaiting response...</span>
                </div>
              )}
              {predictionState.error && (
                <Alert variant="destructive">
                  <Terminal className="h-4 w-4" />
                  <AlertTitle>Error</AlertTitle>
                  <AlertDescription>{predictionState.error}</AlertDescription>
                </Alert>
              )}
              {predictionState.data ? (
                <CodeBlock
                  code={JSON.stringify(predictionState.data, null, 2)}
                />
              ) : (
                <CodeBlock
                  code={JSON.stringify(
                    {
                      activityLevel: "High",
                      reasoning: "Awaiting prediction...",
                    },
                    null,
                    2
                  )}
                />
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
