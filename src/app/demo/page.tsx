"use client";

import { useState, useEffect, useActionState } from "react";
import { Loader2, Terminal } from "lucide-react";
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
import { getPrediction, type PredictionState } from "./actions";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { cn } from "@/lib/utils";

const chartConfig = {
  value: {
    label: "Value",
    color: "hsl(var(--accent))",
  },
} satisfies ChartConfig;

export default function DemoPage() {
  const [formValues, setFormValues] = useState({
    polarity: 50,
    molecularWeight: 300,
    bindingEnergy: -5,
  });
  const [chartData, setChartData] = useState<Array<{step: number; value: number}>>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const initialState: PredictionState = { data: null, error: null };
  const [state, formAction] = useActionState(getPrediction, initialState);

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

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    const formData = new FormData(event.currentTarget);
    formData.set(
      "pauliZExpectationValues",
      JSON.stringify(chartData.map((d) => d.value))
    );
    formAction(formData);
    // The useActionState hook manages the pending state, so we can remove this line.
    // setIsSubmitting(false);
  };
  
  // useActionState provides a pending state, let's use it.
  useEffect(() => {
    setIsSubmitting(false);
  }, [state]);


  return (
    <div className="container py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight text-primary sm:text-5xl">
          Interactive Quantum Model
        </h1>
        <p className="mt-3 max-w-2xl mx-auto text-xl text-foreground/80 sm:mt-4">
          Adjust the molecular descriptors to see how they affect the quantum
          circuit and the predicted drug activity.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-start">
        <Card>
          <CardHeader>
            <CardTitle>Molecular Descriptors</CardTitle>
            <CardDescription>
              Slide to adjust input values for the simulation.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="space-y-4">
                <Label htmlFor="polarity">
                  Polarity: {formValues.polarity.toFixed(2)}
                </Label>
                <Slider
                  id="polarity"
                  name="polarity"
                  min={0}
                  max={100}
                  step={0.1}
                  value={[formValues.polarity]}
                  onValueChange={handleSliderChange("polarity")}
                  disabled={isSubmitting}
                />
              </div>

              <div className="space-y-4">
                <Label htmlFor="molecularWeight">
                  Molecular Weight: {formValues.molecularWeight.toFixed(2)} Da
                </Label>
                <Slider
                  id="molecularWeight"
                  name="molecularWeight"
                  min={100}
                  max={1000}
                  step={1}
                  value={[formValues.molecularWeight]}
                  onValueChange={handleSliderChange("molecularWeight")}
                  disabled={isSubmitting}
                />
              </div>

              <div className="space-y-4">
                <Label htmlFor="bindingEnergy">
                  Binding Energy: {formValues.bindingEnergy.toFixed(2)} kcal/mol
                </Label>
                <Slider
                  id="bindingEnergy"
                  name="bindingEnergy"
                  min={-20}
                  max={0}
                  step={0.1}
                  value={[formValues.bindingEnergy]}
                  onValueChange={handleSliderChange("bindingEnergy")}
                  disabled={isSubmitting}
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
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

          {(state.data || state.error) && (
            <Card className="bg-gradient-to-br from-card to-blue-950/20">
              <CardHeader>
                <CardTitle>AI Prediction</CardTitle>
              </CardHeader>
              <CardContent>
                {state.error && (
                  <Alert variant="destructive">
                    <Terminal className="h-4 w-4" />
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>{state.error}</AlertDescription>
                  </Alert>
                )}
                {state.data && (
                  <div className="space-y-4">
                    <div className="flex items-baseline gap-4">
                      <p className="text-lg">Predicted Activity:</p>
                      <p
                        className={cn("text-2xl font-bold", {
                          "text-accent": state.data.activityLevel === "High",
                          "text-primary": state.data.activityLevel === "Medium",
                          "text-destructive": state.data.activityLevel === "Low",
                        })}
                      >
                        {state.data.activityLevel}
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Reasoning:</h4>
                      <p className="text-foreground/80">
                        {state.data.reasoning}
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
