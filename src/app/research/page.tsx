import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { BookOpen, FlaskConical, Lightbulb } from "lucide-react";

const articles = [
  {
    title: "Understanding Hybrid Quantum-Classical Models",
    description:
      "An in-depth look at how we combine the power of quantum and classical computers to tackle complex problems in drug discovery.",
    icon: Lightbulb,
  },
  {
    title: "Tutorial: Your First Quantum Circuit with PennyLane",
    description:
      "Follow our step-by-step guide to build a simple quantum circuit for molecular simulation. No quantum physics PhD required!",
    icon: BookOpen,
  },
  {
    title: "Case Study: Predicting Binding Affinity for Kinase Inhibitors",
    description:
      "Discover how Q-Pharma AI's models outperformed traditional methods in a real-world drug discovery challenge.",
    icon: FlaskConical,
  },
];

export default function ResearchPage() {
  return (
    <div className="container py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight text-primary sm:text-5xl">
          Research & Education
        </h1>
        <p className="mt-3 max-w-2xl mx-auto text-xl text-foreground/80 sm:mt-4">
          Dive deeper into the quantum science and technology powering our
          platform.
        </p>
      </div>

      <div className="grid gap-8 max-w-4xl mx-auto">
        {articles.map((article, index) => (
          <Card
            key={index}
            className="hover:border-primary/80 transition-colors"
          >
            <CardHeader className="flex flex-row items-center gap-4">
              <div className="bg-primary/10 p-3 rounded-full">
                <article.icon className="h-6 w-6 text-primary" />
              </div>
              <div>
                <CardTitle>{article.title}</CardTitle>
                <CardDescription className="mt-1">
                  {article.description}
                </CardDescription>
              </div>
            </CardHeader>
          </Card>
        ))}
      </div>
      <div className="text-center mt-12">
        <p className="text-muted-foreground">More content coming soon...</p>
      </div>
    </div>
  );
}
