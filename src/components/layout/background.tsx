/**
 * Ambient page backdrop: soft gradient washes, a faint grid and a vignette.
 * Purely decorative, sits behind all content.
 */
export function Background() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute inset-0 bg-surface-grid [mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)] opacity-[0.35]" />
      <div className="absolute -top-40 -left-32 size-[38rem] rounded-full bg-primary/12 blur-[120px]" />
      <div className="absolute top-1/3 -right-40 size-[34rem] rounded-full bg-primary/8 blur-[130px]" />
      <div className="absolute -bottom-52 left-1/4 size-[40rem] rounded-full bg-muted-foreground/6 blur-[140px]" />
    </div>
  );
}
