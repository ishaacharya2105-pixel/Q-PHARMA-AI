
"use client";

import { Check, Clipboard } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./ui/tooltip";

export function CodeBlock({
  code,
  className,
}: {
  code: string;
  className?: string;
}) {
  const [hasCopied, setHasCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(code.trim());
    setHasCopied(true);
    setTimeout(() => {
      setHasCopied(false);
    }, 2000);
  };

  return (
    <div
      className={cn(
        "relative bg-card rounded-lg border text-sm",
        className
      )}
    >
      <pre className="p-4 pr-12 overflow-x-auto font-mono">
        <code>{code.trim()}</code>
      </pre>
      <TooltipProvider>
        <Tooltip open={hasCopied}>
          <TooltipTrigger asChild>
            <Button
              size="icon"
              variant="ghost"
              className="absolute top-2 right-2 h-8 w-8 text-foreground/60 hover:text-foreground"
              onClick={copyToClipboard}
              aria-label="Copy code"
            >
              <Clipboard className="h-4 w-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Copied!</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    </div>
  );
}

    