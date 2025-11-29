export function Footer() {
  return (
    <footer className="border-t border-border/40 py-6 md:py-8">
      <div className="container flex flex-col items-center justify-center gap-4 md:flex-row md:justify-between">
        <p className="text-balance text-center text-sm leading-loose text-muted-foreground md:text-left">
          Q-Pharma AI: Where Quantum Meets Medicine.
        </p>
        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Q-Pharma AI. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
