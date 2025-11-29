
'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Atom,
  ChevronDown,
  CircuitBoard,
  Cpu,
  Dna,
  FileJson,
  FlaskConical,
  GraduationCap,
  Lightbulb,
  Microscope,
  Puzzle,
  Scale,
  Thermometer,
  Zap,
} from 'lucide-react';
import { QuantumCircuitVisualizer } from '@/components/quantum-visualizer';

export default function ResearchPage() {
  return (
    <div className="container py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight text-primary sm:text-5xl">
          How It Works: Quantum-Powered Drug Analysis
        </h1>
        <p className="mt-3 max-w-3xl mx-auto text-xl text-foreground/80 sm:mt-4">
          Our platform combines classical molecular data with quantum circuit
          simulations to predict drug activity. Follow the steps below to see
          how a molecule is transformed into an AI-driven insight.
        </p>
      </div>

      <div className="relative max-w-2xl mx-auto flex flex-col items-center gap-8">
        {/* Step 1 */}
        <Card className="w-full shadow-lg">
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="flex-shrink-0 bg-primary/10 text-primary p-3 rounded-full">
                <FlaskConical className="h-6 w-6" />
              </div>
              <div>
                <CardTitle>Step 1: Molecule Characterization</CardTitle>
                <CardDescription>
                  We start with a drug molecule, either from a known drug or a
                  newly designed candidate.
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="flex flex-col md:flex-row items-center justify-between gap-6 p-6">
            <div className="text-center">
              <Dna className="h-24 w-24 text-accent mx-auto" />
              <p className="mt-2 font-semibold">Drug Molecule</p>
            </div>
            <div className="text-foreground/80 text-3xl font-light hidden md:block">
              →
            </div>
            <div className="flex flex-wrap gap-4 justify-center">
              <div className="flex items-center gap-2 p-2 border rounded-lg bg-card-dark">
                <Thermometer className="w-5 h-5 text-primary" />
                <span className="text-sm">Polarity</span>
              </div>
              <div className="flex items-center gap-2 p-2 border rounded-lg bg-card-dark">
                <Scale className="w-5 h-5 text-primary" />
                <span className="text-sm">Molecular Weight</span>
              </div>
              <div className="flex items-center gap-2 p-2 border rounded-lg bg-card-dark">
                <Zap className="w-5 h-5 text-primary" />
                <span className="text-sm">Binding Energy</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <ChevronDown className="w-10 h-10 text-foreground/30" />

        {/* Step 2 */}
        <Card className="w-full shadow-lg">
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="flex-shrink-0 bg-primary/10 text-primary p-3 rounded-full">
                <CircuitBoard className="h-6 w-6" />
              </div>
              <div>
                <CardTitle>Step 2: Quantum Circuit Simulation</CardTitle>
                <CardDescription>
                  The molecular descriptors are used as inputs to dynamically
                  configure a simulated quantum circuit.
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            <QuantumCircuitVisualizer
              polarity={50}
              molecularWeight={300}
              bindingEnergy={-10}
            />
            <div className="flex items-center justify-center mt-6 gap-4 text-foreground/80">
                <p className="text-center">The circuit's output is measured as <br /> <span className="font-semibold text-primary">Pauli-Z Expectation Values</span>.</p>
            </div>
          </CardContent>
        </Card>

        <ChevronDown className="w-10 h-10 text-foreground/30" />

        {/* Step 3 */}
        <Card className="w-full shadow-lg">
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="flex-shrink-0 bg-primary/10 text-primary p-3 rounded-full">
                <Cpu className="h-6 w-6" />
              </div>
              <div>
                <CardTitle>Step 3: AI Prediction</CardTitle>
                <CardDescription>
                  The quantum outputs and classical descriptors are fed into an
                  AI model to predict the final drug activity.
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-6 flex flex-col items-center gap-4">
                 <div className="bg-background/50 border p-4 rounded-lg w-full">
                    <p className="text-sm text-center text-foreground/80">
                        The AI analyzes the combined data to determine if the drug's activity is High, Medium, or Low, and provides its reasoning.
                    </p>
                 </div>
                 <div className="flex items-center gap-4">
                    <div className="p-3 bg-accent/20 border-accent/50 border rounded-lg">
                        <p className="text-lg font-bold text-accent">High Activity</p>
                    </div>
                 </div>
            </CardContent>
          </Card>
        </Card>
      </div>

       <div className="text-center mt-20">
        <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">
         Why This Matters
        </h2>
        <p className="mt-3 max-w-3xl mx-auto text-xl text-foreground/80 sm:mt-4">
          By integrating quantum-inspired data, our AI can capture subtle molecular behaviors that classical models might miss, leading to more accurate and reliable drug discovery.
        </p>
      </div>
    </div>
  );
}
