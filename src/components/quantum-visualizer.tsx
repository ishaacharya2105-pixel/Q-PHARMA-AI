"use client";

import { cn } from "@/lib/utils";

type QuantumVisualizerProps = {
  polarity: number;
  molecularWeight: number;
  bindingEnergy: number;
};

const Qubit = ({
  y,
  id,
  rotation,
}: {
  y: number;
  id: string;
  rotation: number;
}) => (
  <g transform={`translate(10, ${y})`}>
    <line
      x1="0"
      y1="0"
      x2="280"
      y2="0"
      stroke="hsl(var(--foreground))"
      strokeOpacity="0.3"
    />
    <text
      fill="hsl(var(--foreground))"
      x="-5"
      y="4"
      textAnchor="end"
      fontSize="12"
    >{`q${id}`}</text>
    <circle cx="0" cy="0" r="4" fill="hsl(var(--primary))" />

    <g transform={`translate(80, 0)`}>
      <rect
        x="-10"
        y="-10"
        width="20"
        height="20"
        fill="hsl(var(--accent))"
        stroke="hsl(var(--accent-foreground))"
      />
      <text
        fill="hsl(var(--accent-foreground))"
        x="0"
        y="4"
        textAnchor="middle"
        fontSize="12"
        fontWeight="bold"
      >
        R
      </text>
      <animateTransform
        attributeName="transform"
        type="rotate"
        from={`0 80 ${y}`}
        to={`360 80 ${y}`}
        dur={`${5 / (rotation + 0.1)}s`}
        repeatCount="indefinite"
      />
    </g>

    <g transform={`translate(180, 0)`}>
      <rect
        x="-10"
        y="-10"
        width="20"
        height="20"
        fill="hsl(var(--primary))"
        stroke="hsl(var(--primary-foreground))"
      />
      <text
        fill="hsl(var(--primary-foreground))"
        x="0"
        y="4"
        textAnchor="middle"
        fontSize="12"
        fontWeight="bold"
      >
        H
      </text>
    </g>
  </g>
);

const CNOT = ({ y1, y2 }: { y1: number; y2: number }) => (
  <g>
    <line x1="130" y1={y1} x2="130" y2={y2} stroke="hsl(var(--accent))" />
    <circle cx="130" cy={y1} r="4" fill="hsl(var(--accent))" />
    <circle
      cx="130"
      cy={y2}
      r="8"
      stroke="hsl(var(--accent))"
      strokeWidth="2"
      fill="none"
    />
    <line x1="125" y1={y2 - 5} x2="135" y2={y2 + 5} stroke="hsl(var(--accent))" />
    <line x1="125" y1={y2 + 5} x2="135" y2={y2 - 5} stroke="hsl(var(--accent))" />
  </g>
);

const Measurement = ({ y }: { y: number }) => (
  <g transform={`translate(250, ${y - 10})`}>
    <path
      d="M-10 10 C -10 -10, 10 -10, 10 10"
      stroke="hsl(var(--foreground))"
      fill="none"
    />
    <line
      x1="0"
      y1="10"
      x2="10"
      y2="20"
      stroke="hsl(var(--foreground))"
    />
    <line
      x1="0"
      y1="10"
      x2="-2"
      y2="15"
      stroke="hsl(var(--foreground))"
    />
    <text
      fill="hsl(var(--foreground))"
      x="0"
      y="30"
      textAnchor="middle"
      fontSize="10"
    >
      M
    </text>
  </g>
);

export const QuantumCircuitVisualizer = ({
  polarity,
  molecularWeight,
  bindingEnergy,
}: QuantumVisualizerProps) => {
  const rotation1 = polarity / 100;
  const rotation2 = molecularWeight / 1000;
  const rotation3 = bindingEnergy / 100;

  return (
    <div className="bg-card p-4 rounded-lg border border-border shadow-md w-full max-w-md mx-auto">
      <h3 className="text-lg font-semibold mb-4 text-center">
        Quantum Circuit Visualization
      </h3>
      <svg viewBox="0 0 300 120" className="w-full h-auto">
        <Qubit y={20} id="0" rotation={rotation1} />
        <Qubit y={50} id="1" rotation={rotation2} />
        <Qubit y={80} id="2" rotation={rotation3} />
        <CNOT y1={20} y2={50} />
        <CNOT y1={50} y2={80} />
        <Measurement y={20} />
        <Measurement y={50} />
        <Measurement y={80} />
      </svg>
    </div>
  );
};
