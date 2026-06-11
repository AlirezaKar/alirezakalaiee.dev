export function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-4 border-b border-border pb-2 text-lg font-normal tracking-wide text-foreground underline decoration-foreground underline-offset-4">
      {children}
    </h2>
  );
}
