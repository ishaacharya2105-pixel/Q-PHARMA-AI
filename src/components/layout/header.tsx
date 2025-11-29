"use client";

import Link from "next/link";
import { Beaker, Bot, Code, TestTube2, PencilRuler } from "lucide-react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/demo", label: "Demo", icon: TestTube2 },
  { href: "/design", label: "Design", icon: PencilRuler },
  { href: "/research", label: "Research", icon: Beaker },
  { href: "/developer", label: "API", icon: Code },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <Bot className="h-6 w-6 text-primary" />
          <span className="font-bold text-lg">Q-Pharma AI</span>
        </Link>
        <nav className="flex items-center gap-4 text-sm lg:gap-6">
          {navLinks.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                "transition-colors hover:text-foreground/80 flex items-center gap-1.5",
                pathname === href ? "text-foreground" : "text-foreground/60"
              )}
            >
              <Icon className="h-4 w-4 hidden sm:inline-block" />
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
