import { Suspense, lazy, useEffect, useRef, useState } from "react";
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
 * Lazy-loaded, reduced-motion aware wrapper around the Three.js hero scene.
 * Falls back to a static gradient when WebGL is unavailable or motion is reduced.
 */
export function HeroCanvas({ className }: { className?: string }) {
  const reduceMotion = useReducedMotion();
  const { resolvedTheme } = useTheme();
  const [webgl, setWebgl] = useState<boolean | null>(null);
  const [visible, setVisible] = useState(true);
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
            <HeroScene accent={accent} muted={muted} />
          ) : (
            <div className="size-full bg-gradient-to-br from-primary/20 via-primary/8 to-background" />
          )}
        </Suspense>
      )}
    </div>
  );
}
