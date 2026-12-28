"use client";

import { useEffect, useRef } from "react";
import type { BytesOptions } from "./engine";

/** The 3D blocks. Options are read once when the page opens, so pass values that do not change. */
export default function Bytes({ className = "", ...options }: BytesOptions & { className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const saved = useRef(options);

  useEffect(() => {
    let stop: (() => void) | null = null;
    let gone = false;
    import("./engine").then(({ startBytes }) => {
      if (!gone && canvas.current) stop = startBytes(canvas.current, saved.current);
    });
    return () => {
      gone = true;
      stop?.();
    };
  }, []);

  return <canvas ref={canvas} aria-hidden="true" className={`absolute inset-0 h-full w-full ${className}`} />;
}
