import { useLayoutEffect, useState } from "react";
import { LegacyParticleCanvas, type ParticleCanvasManagerProps } from "./LegacyParticleCanvas";
import { WebGLParticleCanvas } from "./WebGLParticleCanvas";
import { isShapeItem } from "./particles/shapes";

export { PARTICLE_COLOR_PALETTE } from "./LegacyParticleCanvas";

const supportsWebGL2 = () => {
  try {
    return Boolean(document.createElement("canvas").getContext("webgl2"));
  } catch {
    return false;
  }
};

// ?engine=2d forces the original 2D engine, for comparison and debugging
const forces2D = () => new URLSearchParams(window.location.search).get("engine") === "2d";

/** Uses the GPU particle engine where supported, and falls back to the 2D engine otherwise */
export function ParticleCanvasManager(props: ParticleCanvasManagerProps) {
  const [useWebGL, setUseWebGL] = useState(() => typeof window !== "undefined" && !forces2D() && supportsWebGL2());

  // Keep the existing fixed field aligned to the space reserved for the plane.
  useLayoutEffect(() => {
    if (props.currentWord !== "SHAPE:plane" || props.mode !== "text" || props.wordSequence) return;
    const slot = document.getElementById("plane-slot");
    const canvas = document.querySelector<HTMLCanvasElement>("canvas[data-particle-field]");
    if (!slot || !canvas) return;
    const align = () => {
      const box = slot.getBoundingClientRect();
      canvas.style.translate = "0 " + Math.round(box.top + box.height / 2 - innerHeight / 2) + "px";
    };
    align();
    const observer = new ResizeObserver(align);
    observer.observe(slot);
    window.addEventListener("scroll", align, { passive: true });
    window.addEventListener("resize", align);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", align);
      window.removeEventListener("resize", align);
      canvas.style.translate = "";
    };
  }, [props.currentWord, props.mode, props.wordSequence, useWebGL]);

  if (useWebGL) {
    return (
      <WebGLParticleCanvas
        {...props}
        onEngineFailure={(reason) => {
          console.warn(`[particles] Falling back to the 2D engine: ${reason}`);
          setUseWebGL(false);
        }}
      />
    );
  }
  // The 2D engine can't draw 3D shapes, so it only cycles through the words
  const sequence = props.wordSequence?.filter((item) => !isShapeItem(item));
  return <LegacyParticleCanvas {...props} wordSequence={sequence} autoCycle={props.autoCycle && (sequence?.length ?? 0) > 1} />;
}
