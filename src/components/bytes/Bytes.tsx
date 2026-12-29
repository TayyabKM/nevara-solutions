"use client";

import { useEffect, useRef, useState } from "react";
import type { BytesOptions } from "./engine";

/**
 * The 3D blocks, or a still picture of them when the browser has no WebGL2.
 * Options are read once when the page opens, so pass values that do not change.
 */
export default function Bytes({ className = "", ...options }: BytesOptions & { className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const saved = useRef(options);
  const [still, setStill] = useState(false);

  useEffect(() => {
    let stop: (() => void) | null = null;
    let gone = false;
    const start = async () => {
      if (still) {
        const { drawStill } = await import("./still");
        if (!gone && canvas.current) stop = drawStill(canvas.current, saved.current);
        return;
      }
      const { startBytes } = await import("./engine");
      if (gone || !canvas.current) return;
      stop = startBytes(canvas.current, saved.current);
      if (!stop) setStill(true);
    };
    start();
    return () => {
      gone = true;
      stop?.();
    };
  }, [still]);

  // A canvas can only be used for one kind of drawing, so the still picture gets a new one
  return <canvas key={still ? "still" : "live"} ref={canvas} aria-hidden="true" className={`absolute inset-0 h-full w-full ${className}`} />;
}
