import {
  Suspense,
  lazy,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { useTheme } from "next-themes";
import { useReducedMotion } from "motion/react";

const HeroScene = lazy(() => import("./hero-scene"));

function supportsWebGL(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl2") || canvas.getContext("webgl")),
    );
  } catch {
    return false;
  }
}

/**
 * Full-bleed hero canvas.
 *
 * The scene covers the whole hero section rather than a cropped square, and
 * falls back to a static gradient when WebGL is unavailable or motion is
 * reduced.
 */
export function HeroCanvas({ className }: { className?: string }) {
  const reduceMotion = useReducedMotion();
  const { resolvedTheme } = useTheme();
  const [webgl, setWebgl] = useState<boolean | null>(null);
  const [visible, setVisible] = useState(true);
  const [tech, setTech] = useState<string | null>(null);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setWebgl(supportsWebGL());
  }, []);

  useEffect(() => {
    const node = wrapperRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => setVisible(entries[0]?.isIntersecting ?? true),
      { threshold: 0.01 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const handleTechChange = useCallback((name: string | null) => {
    setTech(name);
  }, []);

  const handlePointerMove = useCallback((x: number, y: number) => {
    setPointer({ x, y });
  }, []);

  const isDark = resolvedTheme === "dark";
  const accent = isDark ? "#e8a76a" : "#b4653a";
  const muted = isDark ? "#3d4a63" : "#8fa3bf";

  const showStatic = webgl === false || reduceMotion;

  return (
    <div ref={wrapperRef} className={className} aria-hidden="true">
      {showStatic ? (
        <div className="size-full bg-gradient-to-br from-primary/25 via-primary/10 to-background blur-2xl" />
      ) : (
        <Suspense fallback={null}>
          {visible ? (
            <HeroScene
              accent={accent}
              muted={muted}
              onTechChange={handleTechChange}
              onPointerMove={handlePointerMove}
            />
          ) : (
            <div className="size-full bg-gradient-to-br from-primary/20 via-primary/8 to-background" />
          )}
        </Suspense>
      )}

      {tech && !showStatic ? (
        <div
          className="pointer-events-none fixed z-20 -translate-x-1/2 -translate-y-[calc(100%+0.75rem)] rounded-full border border-border bg-background/85 px-3 py-1 font-mono text-xs tracking-wide backdrop-blur-sm"
          style={{ left: pointer.x, top: pointer.y }}
        >
          {tech}
        </div>
      ) : null}

      {/* Scrim keeps the copy readable over the orb on narrow screens. */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/95 via-background/85 to-background/60 lg:hidden" />
    </div>
  );
}
