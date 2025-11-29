
"use client";

import { useState, useEffect, useActionState } from "react";
import { Loader2, Terminal, PencilRuler } from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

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
import { QuantumCircuitVisualizer } from "@/components/quantum-visualizer";
import { getPrediction, type PredictionState } from "@/app/demo/actions";
import { getDrugDesignAction, type DrugDesignState } from "./actions";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";

const chartConfig = {
  value: {
    label: "Value",
    color: "hsl(var(--accent))",
  },
} satisfies ChartConfig;

export default function DesignPage() {
  const { toast } = useToast();
  const [formValues, setFormValues] = useState({
    polarity: 50,
    molecularWeight: 300,
    bindingEnergy: -5,
  });
  const [chartData, setChartData] = useState<Array<{step: number; value: number}>>([]);
  const [designInfluence, setDesignInfluence] = useState(0);
  
  const predictionInitialState: PredictionState = { data: null, error: null };
  const [predictionState, predictionAction, isPredictionPending] = useActionState(getPrediction, predictionInitialState);

  const drugDesignInitialState: DrugDesignState = { data: null, error: null };
  const [drugDesignState, drugDesignAction, isDrugDesignPending] = useActionState(getDrugDesignAction, drugDesignInitialState);

  useEffect(() => {
    if (drugDesignState.data) {
        setFormValues(prev => ({
            ...prev,
            polarity: drugDesignState.data?.polarity ?? prev.polarity,
            molecularWeight: drugDesignState.data?.molecularWeight ?? prev.molecularWeight,
            bindingEnergy: drugDesignState.data?.bindingEnergy ?? prev.bindingEnergy
        }));
        setDesignInfluence(drugDesignState.data.generatedDrugName.length / 10);
    }
    if (drugDesignState.error) {
        toast({
            variant: "destructive",
            title: "Error Generating Drug",
            description: drugDesignState.error,
        });
    }
  }, [drugDesignState, toast]);

  useEffect(() => {
    const data = [];
    for (let i = 0; i < 10; i++) {
      // Different calculation for the design page
      const base = Math.cos(i * (formValues.polarity + designInfluence) / 60); 
      const noise = (Math.random() - 0.5) * 0.15;
      const weightEffect = 1 - (formValues.molecularWeight / 1200);
      const energyEffect = 1 + (formValues.bindingEnergy / 12);
      data.push({
        step: i,
        value: parseFloat((base * weightEffect * energyEffect + noise).toFixed(4)),
      });
    }
    setChartData(data);
  }, [formValues, designInfluence]);


  const handleSliderChange =
    (name: keyof typeof formValues) => (value: number[]) => {
      setFormValues((prev) => ({ ...prev, [name]: value[0] }));
    };
    
  const isPending = isPredictionPending || isDrugDesignPending;

  // Modified props for the visualizer to make it look different
  const visualizerProps = {
      polarity: formValues.polarity + designInfluence * 5,
      molecularWeight: formValues.molecularWeight - designInfluence * 20,
      bindingEnergy: formValues.bindingEnergy - designInfluence
  }

  return (
    <div className="container py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight text-primary sm:text-5xl">
          Disease-based Drug Designer
        </h1>
        <p className="mt-3 max-w-2xl mx-auto text-xl text-foreground/80 sm:mt-4">
          Enter a disease and let our AI generate a hypothetical drug candidate with ideal molecular properties.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-start">
        <Card>
          <CardHeader>
            <CardTitle>Drug Candidate Generation</CardTitle>
            <CardDescription>
              Start by providing a disease name to generate a starting point for a new drug.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form action={drugDesignAction} className="flex gap-2 mb-6">
                <Input name="diseaseName" placeholder="e.g., Type-2 Diabetes, Alzheimer's..." disabled={isPending} />
                <Button type="submit" variant="outline" size="icon" disabled={isPending}>
                    {isDrugDesignPending ? <Loader2 className="animate-spin" /> : <PencilRuler />}
                    <span className="sr-only">Generate</span>
                </Button>
            </form>
            
            {drugDesignState.data && (
                <Card className="mb-6 bg-gradient-to-br from-card to-primary/10">
                    <CardHeader>
                        <CardTitle className="text-xl">{drugDesignState.data.generatedDrugName}</CardTitle>
                        <CardDescription>Suggested candidate for {drugDesignState.data.targetProtein}</CardDescription>
                    </CardHeader>
                    <CardContent className="text-sm space-y-2">
                        <p><span className="font-semibold text-foreground/90">Mechanism:</span> {drugDesignState.data.mechanism}</p>
                    </CardContent>
                </Card>
            )}

            <form action={predictionAction} className="space-y-8">
              <input
                type="hidden"
                name="pauliZExpectationValues"
                value={JSON.stringify(chartData.map((d) => d.value))}
              />
              <input type="hidden" name="polarity" value={formValues.polarity} />
              <input type="hidden" name="molecularWeight" value={formValues.molecularWeight} />
              <input type="hidden" name="bindingEnergy" value={formValues.bindingEnergy} />
              <div className="space-y-4">
                <Label htmlFor="polarity">
                  Polarity: {formValues.polarity.toFixed(2)}
                </Label>
                <Slider
                  id="polarity"
                  min={-10}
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
                  step={1}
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
                disabled={isPending || !drugDesignState.data}
              >
                {isPredictionPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  "Predict Drug Activity"
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="space-y-8">
          <QuantumCircuitVisualizer {...visualizerProps} />
          <Card>
            <CardHeader>
              <CardTitle>Circuit Output</CardTitle>
              <CardDescription>
                Real-time graph of Pauli-Z expectation values.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={chartConfig}
                className="h-[200px] w-full"
              >
                <LineChart
                  data={chartData}
                  margin={{ top: 5, right: 20, left: -10, bottom: 5 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    strokeOpacity={0.3}
                  />
                  <XAxis
                    dataKey="step"
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                  />
                  <YAxis
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                    domain={[-1.5, 1.5]}
                  />
                  <Tooltip
                    cursor={false}
                    content={<ChartTooltipContent indicator="dot" />}
                  />
                  <Line
                    dataKey="value"
                    type="monotone"
                    stroke="var(--color-value)"
                    strokeWidth={3}
                    dot={false}
                  />
                </LineChart>
              </ChartContainer>
            </CardContent>
          </Card>

          {(predictionState.data || predictionState.error) && (
            <Card className="bg-gradient-to-br from-card to-blue-950/20">
              <CardHeader>
                <CardTitle>AI Prediction</CardTitle>
              </CardHeader>
              <CardContent>
                {predictionState.error && (
                  <Alert variant="destructive">
                    <Terminal className="h-4 w-4" />
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>{predictionState.error}</AlertDescription>
                  </Alert>
                )}
                {predictionState.data && (
                  <div className="space-y-4">
                    <div className="flex items-baseline gap-4">
                      <p className="text-lg">Predicted Activity:</p>
                      <p
                        className={cn("text-2xl font-bold", {
                          "text-accent": predictionState.data.activityLevel === "High",
                          "text-primary": predictionState.data.activityLevel === "Medium",
                          "text-destructive": predictionState.data.activityLevel === "Low",
                        })}
                      >
                        {predictionState.data.activityLevel}
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Reasoning:</h4>
                      <p className="text-foreground/80">
                        {predictionState.data.reasoning}
                      </p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
