import { cn } from "@/utils";

export function Badge({
  children,
  className,
  tone = "default",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "default" | "accent" | "outline";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 font-mono text-xs tracking-wide whitespace-nowrap",
        tone === "default" && "bg-secondary text-secondary-foreground",
        tone === "accent" &&
          "border border-primary/25 bg-primary/12 text-primary",
        tone === "outline" && "border border-border text-muted-foreground",
        className,
      )}
    >
      {children}
    </span>
  );
}
