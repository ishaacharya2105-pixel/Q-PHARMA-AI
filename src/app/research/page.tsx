
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Atom,
  Lightbulb,
} from "lucide-react";

const sections = [
  {
    icon: Lightbulb,
    title: "Introduction to AI-Driven Drug Discovery",
    content:
      "Traditional drug development can take 10–15 years and cost billions. Modern approaches accelerate this process by combining Machine Learning for prediction, quantum-inspired computing for molecular simulation, and big-data analysis for discovering hidden biological relationships. In this section, you’ll learn how these technologies merge into a cohesive pipeline for discovering new therapeutics.",
  },
  {
    icon: Atom,
    title: "How Quantum Descriptors Improve Accuracy",
    content:
      "Quantum-inspired descriptors (e.g., Pauli Z expectation values) represent electronic structure more precisely than classical fingerprints. This makes the system ideal for early-stage drug profiling.",
    benefits: [
      "Better prediction for complex molecules",
      "Faster convergence",
      "Captures non-linear, quantum-level interactions",
    ],
  },
];

export default function ResearchPage() {
  return (
    <div className="container py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight text-primary sm:text-5xl">
          Research & Education Hub
        </h1>
        <p className="mt-3 max-w-3xl mx-auto text-xl text-foreground/80 sm:mt-4">
          A dedicated space for scientists, students, and innovators at the
          intersection of AI, quantum computing, and drug discovery.
        </p>
      </div>

      <div className="grid gap-8 max-w-5xl mx-auto">
        {sections.map((section, index) => (
          <Card key={index} className="overflow-hidden">
            <CardHeader className="flex flex-row items-start gap-4 bg-card/50 p-4">
              <div className="bg-primary/10 p-3 rounded-lg">
                <section.icon className="h-6 w-6 text-primary" />
              </div>
              <div className="flex-1">
                <CardTitle>{section.title}</CardTitle>
                {('description' in section && section.description) && (
                  <CardDescription className="mt-1">
                    {section.description}
                  </CardDescription>
                )}
              </div>
            </CardHeader>
            <CardContent className="p-6 text-foreground/90 space-y-4">
              {('content' in section && section.content) && <p>{section.content}</p>}

              {('benefits' in section && section.benefits) && (
                <ul className="list-disc list-inside space-y-1">
                  {section.benefits.map((benefit, i) => (
                    <li key={i}>{benefit}</li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
