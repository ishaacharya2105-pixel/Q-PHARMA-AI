"use client";

import { cn } from "@/lib/utils";
import React, { useMemo } from "react";

// Molecule SVG - a simplified representation
const MoleculeIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 100 100"
    {...props}
    className={cn("w-24 h-24 text-primary/50", props.className)}
  >
    <g fill="currentColor">
      <circle cx="50" cy="20" r="8" />
      <circle cx="28" cy="40" r="8" />
      <circle cx="72" cy="40" r="8" />
      <circle cx="28" cy="75" r="8" />
      <circle cx="72" cy="75" r="8" />
      <circle cx="50" cy="95" r="8" />
    </g>
    <g
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      fill="none"
      className="opacity-50"
    >
      <line x1="50" y1="20" x2="35" y2="35" />
      <line x1="50" y1="20" x2="65" y2="35" />
      <line x1="28" y1="40" x2="28" y2="75" />
      <line x1="72" y1="40" x2="72" y2="75" />
      <line x1="28" y1="75" x2="45" y2="90" />
      <line x1="72" y1="75" x2="55" y2="90" />
    </g>
  </svg>
);

export const HeroAnimation = () => {
  const orbits = useMemo(
    () => [
      { id: 1, size: 80, duration: "10s", delay: "0s", color: "text-primary" },
      { id: 2, size: 120, duration: "12s", delay: "-2s", color: "text-accent" },
      {
        id: 3,
        size: 160,
        duration: "15s",
        delay: "-4s",
        color: "text-primary/70",
      },
    ],
    []
  );

  return (
    <div className="relative w-64 h-64 flex items-center justify-center">
      <style jsx>{`
        .orbit-container {
          animation: rotate var(--duration) linear infinite;
          animation-delay: var(--delay);
        }
        @keyframes rotate {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        .qubit {
          animation: pulse 3s ease-in-out infinite;
        }
        @keyframes pulse {
          0%,
          100% {
            transform: scale(1);
            opacity: 1;
          }
          50% {
            transform: scale(1.3);
            opacity: 0.7;
          }
        }
      `}</style>

      <MoleculeIcon className="z-10" />

      {orbits.map((orbit) => (
        <div
          key={orbit.id}
          className="orbit-container absolute rounded-full border border-dashed border-border"
          style={{
            width: `${orbit.size}px`,
            height: `${orbit.size}px`,
            // @ts-ignore
            "--duration": orbit.duration,
            "--delay": orbit.delay,
          }}
        >
          <div
            className={cn(
              "qubit absolute top-1/2 left-0 -translate-y-1/2 w-3 h-3 rounded-full shadow-lg",
              orbit.color
            )}
            style={{
              background: "currentColor",
              boxShadow: `0 0 10px currentColor, 0 0 20px currentColor`,
            }}
          />
        </div>
      ))}
    </div>
  );
};
