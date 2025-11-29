import { Button } from "@/components/ui/button";
import Link from "next/link";
import { HeroAnimation } from "@/components/hero-animation";
import { Cpu, Dna, Zap } from "lucide-react";
import Image from "next/image";
import placeholderImages from "@/lib/placeholder-images.json";

const featureCards = [
  {
    icon: Zap,
    title: "Accelerated Discovery",
    description:
      "Predict molecular properties in minutes, not months. Our quantum models offer unprecedented speed.",
  },
  {
    icon: Dna,
    title: "Complex Modeling",
    description:
      "Simulate intricate quantum interactions that are impossible for classical computers to handle.",
  },
  {
    icon: Cpu,
    title: "Hybrid Power",
    description:
      "Combining the strengths of quantum and classical computing for optimal performance and accuracy.",
  },
];

const partners = placeholderImages.placeholderImages.filter((p) =>
  p.id.startsWith("partner-")
);

export default function Home() {
  return (
    <div className="flex flex-col items-center">
      <section className="w-full py-20 md:py-32">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 xl:gap-16 items-center">
            <div className="flex flex-col justify-center space-y-4 text-center lg:text-left">
              <div className="space-y-2">
                <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl text-primary font-headline">
                  Revolutionizing Drug Discovery with Quantum Intelligence
                </h1>
                <p className="max-w-[600px] text-foreground/80 md:text-xl mx-auto lg:mx-0">
                  Harness the power of quantum computing to model molecular
                  interactions and predict drug efficacy faster than ever
                  before.
                </p>
              </div>
              <div className="w-full max-w-sm space-y-2 mx-auto lg:mx-0">
                <Link href="/demo">
                  <Button
                    size="lg"
                    className="w-full sm:w-auto bg-accent text-accent-foreground hover:bg-accent/90"
                  >
                    Try the Quantum Model
                  </Button>
                </Link>
              </div>
            </div>
            <div className="flex items-center justify-center">
              <HeroAnimation />
            </div>
          </div>
        </div>
      </section>

      <section id="overview" className="w-full py-12 md:py-24 bg-card">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm text-primary">
                Key Features
              </div>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                How Quantum Circuits Drive Insight
              </h2>
              <p className="max-w-[900px] text-foreground/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Our platform translates complex molecular data into quantum
                states. By measuring the output, we can infer properties like
                binding affinity and drug activity with remarkable precision.
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:max-w-none lg:grid-cols-3 pt-12">
            {featureCards.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="grid gap-1 text-center md:text-left md:flex md:items-start md:gap-4"
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <div className="grid gap-1">
                  <h3 className="text-lg font-bold">{title}</h3>
                  <p className="text-sm text-foreground/80">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="partners" className="w-full py-12 md:py-24">
        <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
          <div className="space-y-3">
            <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight">
              Our Research Partners & Collaborators
            </h2>
            <p className="mx-auto max-w-[600px] text-foreground/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              We are proud to work with leading institutions at the forefront of
              quantum research.
            </p>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 lg:gap-16 mt-8">
            {partners.map((partner) => (
              <div
                key={partner.id}
                className="grayscale hover:grayscale-0 transition-all opacity-60 hover:opacity-100"
              >
                <Image
                  src={partner.imageUrl}
                  alt={partner.description}
                  width={140}
                  height={70}
                  className="object-contain"
                  data-ai-hint={partner.imageHint}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
