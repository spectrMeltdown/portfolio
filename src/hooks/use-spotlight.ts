import { useCallback, type PointerEvent } from "react";

/**
 * Returns a pointer-move handler that records the pointer position as
 * `--spotlight-x` / `--spotlight-y` CSS variables on the current element.
 * Touch input is ignored so taps do not leave a glow behind.
 */
export function useSpotlightHandler<T extends HTMLElement>() {
  return useCallback((event: PointerEvent<T>) => {
    if (event.pointerType === "touch") return;

    const target = event.currentTarget;
    const rect = target.getBoundingClientRect();
    target.style.setProperty("--spotlight-x", `${event.clientX - rect.left}px`);
    target.style.setProperty("--spotlight-y", `${event.clientY - rect.top}px`);
  }, []);
}
