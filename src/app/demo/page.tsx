"use client";

import { useState, useEffect, useActionState, useOptimistic } from "react";
import { Loader2, Terminal, Search } from "lucide-react";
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
import { getPrediction, type PredictionState, getDrugInfoAction, type DrugInfoState } from "./actions";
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

export default function DemoPage() {
  const { toast } = useToast();
  const [formValues, setFormValues] = useState({
    polarity: 50,
    molecularWeight: 300,
    bindingEnergy: -5,
  });
  const [chartData, setChartData] = useState<Array<{step: number; value: number}>>([]);
  
  const predictionInitialState: PredictionState = { data: null, error: null };
  const [predictionState, predictionAction, isPredictionPending] = useActionState(getPrediction, predictionInitialState);

  const drugInfoInitialState: DrugInfoState = { data: null, error: null };
  const [drugInfoState, drugInfoAction, isDrugInfoPending] = useActionState(getDrugInfoAction, drugInfoInitialState);

  useEffect(() => {
    if (drugInfoState.data) {
        setFormValues(prev => ({
            ...prev,
            polarity: drugInfoState.data?.polarity ?? prev.polarity,
            molecularWeight: drugInfoState.data?.molecularWeight ?? prev.molecularWeight,
            bindingEnergy: drugInfoState.data?.bindingEnergy ?? prev.bindingEnergy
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

  useEffect(() => {
    const data = [];
    for (let i = 0; i < 10; i++) {
      const base = Math.sin(i * formValues.polarity / 50);
      const noise = (Math.random() - 0.5) * 0.2;
      const weightEffect = 1 - (formValues.molecularWeight / 1000);
      const energyEffect = 1 + (formValues.bindingEnergy / 10);
      data.push({
        step: i,
        value: parseFloat((base * weightEffect * energyEffect + noise).toFixed(4)),
      });
    }
    setChartData(data);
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
          Interactive Quantum Model
        </h1>
        <p className="mt-3 max-w-2xl mx-auto text-xl text-foreground/80 sm:mt-4">
          Search for a drug or adjust the molecular descriptors to see how they affect the quantum
          circuit and the predicted drug activity.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-start">
        <Card>
          <CardHeader>
            <CardTitle>Molecular Descriptors</CardTitle>
            <CardDescription>
              Search for a drug or slide to adjust input values for the simulation.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form action={drugInfoAction} className="flex gap-2 mb-6">
                <Input name="drugName" placeholder="e.g., Aspirin, Ibuprofen..." disabled={isPending} />
                <Button type="submit" variant="outline" size="icon" disabled={isPending}>
                    {isDrugInfoPending ? <Loader2 className="animate-spin" /> : <Search />}
                    <span className="sr-only">Search</span>
                </Button>
            </form>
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
                disabled={isPending}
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
          <QuantumCircuitVisualizer {...formValues} />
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
