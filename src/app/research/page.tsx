
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Atom,
  Beaker,
  BookCopy,
  Cpu,
  Dna,
  GraduationCap,
  Lightbulb,
  FlaskConical,
  Microscope,
  PenTool,
  Sigma,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

const sections = [
  {
    icon: Lightbulb,
    title: "Introduction to AI-Driven Drug Discovery",
    content:
      "Traditional drug development can take 10–15 years and cost billions. Modern approaches accelerate this process by combining Machine Learning for prediction, quantum-inspired computing for molecular simulation, and big-data analysis for discovering hidden biological relationships. In this section, you’ll learn how these technologies merge into a cohesive pipeline for discovering new therapeutics.",
  },
  {
    icon: Microscope,
    title: "Drug Discovery Pipeline",
    description: "A simplified learning model of the process.",
    steps: [
      {
        title: "Disease Understanding",
        description:
          "Identify biological targets, pathways, and molecular mechanisms associated with a condition.",
      },
      {
        title: "Molecule Characterization",
        description:
          "Every molecule is described using parameters like Polarity, Molecular weight, Binding energy, and Pauli operator expectations (quantum descriptors).",
      },
      {
        title: "Predictive Modeling",
        description:
          "Models estimate Binding affinity, Activity level, Toxicity scores, and Drug-likeness (ADMET).",
      },
      {
        title: "Candidate Optimization",
        description:
          "AI automatically improves molecule structures to enhance drug potential.",
      },
    ],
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
  {
    icon: FlaskConical,
    title: "Educational Playground",
    content:
      "Our platform helps students and researchers understand how AI interprets chemical data. Use our platform to explore real scientific behavior:",
    features: [
      "Generate molecular descriptors",
      "Predict a molecule’s binding performance",
      "Visualize changes in polarity or quantum values",
      "Test hypotheses for research or academic projects",
    ],
  },
  {
    icon: Sigma,
    title: "Example Research Questions You Can Explore",
    questions: [
      "How does increasing molecular weight affect predicted activity?",
      "Can a molecule with weak binding energy still show high activity?",
      "What patterns appear in Pauli Z expectation values?",
      "How do different diseases correlate with specific molecular features?",
    ],
  },
  {
    icon: GraduationCap,
    title: "Recommended Learning Modules",
    modules: [
      {
        level: "Beginner",
        topics: [
          "Basics of drug discovery",
          "Chemical descriptors",
          "What is molecular binding?",
        ],
      },
      {
        level: "Intermediate",
        topics: [
          "Understanding quantum descriptors",
          "Data preprocessing",
          "Machine learning for molecular prediction",
        ],
      },
      {
        level: "Advanced",
        topics: [
          "Building custom predictive models",
          "Automating molecule generation",
          "Integrating quantum simulations",
        ],
      },
    ],
  },
  {
    icon: Beaker,
    title: "Use Cases in Research",
    content:
      "This platform can be used for a variety of academic and research purposes:",
    useCases: [
      "University labs teaching computational chemistry",
      "Student projects analyzing molecule datasets",
      "Early drug candidate screening",
      "AI-assisted hypothesis testing",
      "Automated disease-specific drug design",
    ],
  },
  {
    icon: PenTool,
    title: "Citation & Academic Use",
    content:
      "Researchers may cite the platform in publications as: “AI-assisted molecular prediction system integrating classical and quantum-inspired descriptors.” This helps in academic reproducibility.",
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
                {section.description && (
                  <CardDescription className="mt-1">
                    {section.description}
                  </CardDescription>
                )}
              </div>
            </CardHeader>
            <CardContent className="p-6 text-foreground/90 space-y-4">
              {section.content && <p>{section.content}</p>}

              {section.steps && (
                <ol className="list-decimal list-inside space-y-2">
                  {section.steps.map((step, i) => (
                    <li key={i}>
                      <span className="font-semibold">{step.title}:</span>{" "}
                      {step.description}
                    </li>
                  ))}
                </ol>
              )}

              {section.benefits && (
                <ul className="list-disc list-inside space-y-1">
                  {section.benefits.map((benefit, i) => (
                    <li key={i}>{benefit}</li>
                  ))}
                </ul>
              )}

              {section.features && (
                <ul className="list-disc list-inside space-y-1">
                  {section.features.map((feature, i) => (
                    <li key={i}>{feature}</li>
                  ))}
                </ul>
              )}

              {section.questions && (
                <ul className="list-disc list-inside space-y-1">
                  {section.questions.map((question, i) => (
                    <li key={i}>{question}</li>
                  ))}
                </ul>
              )}

              {section.modules && (
                <div className="grid sm:grid-cols-3 gap-4">
                  {section.modules.map((mod) => (
                    <div
                      key={mod.level}
                      className="border rounded-md p-4 space-y-2 bg-background"
                    >
                      <Badge
                        variant={
                          mod.level === "Advanced"
                            ? "destructive"
                            : mod.level === "Intermediate"
                            ? "secondary"
                            : "default"
                        }
                      >
                        {mod.level}
                      </Badge>
                      <ul className="text-sm list-disc list-inside text-muted-foreground">
                        {mod.topics.map((topic, i) => (
                          <li key={i}>{topic}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}

              {section.useCases && (
                <ul className="list-disc list-inside space-y-1">
                  {section.useCases.map((useCase, i) => (
                    <li key={i}>{useCase}</li>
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

    