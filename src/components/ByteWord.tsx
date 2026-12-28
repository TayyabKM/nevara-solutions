"use client";

import { useEffect, useRef } from "react";

const FONT: Record<string, string[]> = {
  N: ["10001", "11001", "11001", "10101", "10011", "10011", "10001"],
  E: ["11111", "10000", "10000", "11110", "10000", "10000", "11111"],
  V: ["10001", "10001", "10001", "01010", "01010", "00100", "00100"],
  A: ["00100", "01010", "01010", "10001", "11111", "10001", "10001"],
  R: ["11110", "10001", "10001", "11110", "10100", "10010", "10001"],
};
const COLOURS = ["#ffffff", "#ffc727", "#7fd0ff", "#ff6440"];
const SPLIT = 3;

/** NEVARA in blocks that scatter away from the pointer and spring back. */
export default function ByteWord() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const blocks: { gx: number; gy: number; x: number; y: number; vx: number; vy: number; hit: number; c: number }[] = [];
    [..."NEVARA"].forEach((letter, l) =>
      FONT[letter].forEach((row, y) =>
        [...row].forEach((on, x) => {
          if (on !== "1") return;
          for (let i = 0; i < SPLIT; i++)
            for (let j = 0; j < SPLIT; j++)
              blocks.push({ gx: (l * 6 + x) * SPLIT + i, gy: y * SPLIT + j, x: 0, y: 0, vx: 0, vy: 0, hit: 0, c: 1 + ((l + x + i * j) % 3) });
        })
      )
    );
    const columns = 35 * SPLIT;
    const rows = 7 * SPLIT;
    const pad = 3;
    let size = 1, frame = 0, visible = false;
    const pointer = { x: -9999, y: -9999 };

    const measure = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      size = canvas.clientWidth / columns;
      canvas.width = canvas.clientWidth * ratio;
      canvas.height = canvas.clientHeight * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      paint();
    };
    const paint = () => {
      ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
      let busy = false;
      const reach = size * 11;
      for (const b of blocks) {
        const hx = b.gx * size;
        const hy = (b.gy + pad) * size;
        const dx = hx + b.x - pointer.x;
        const dy = hy + b.y - pointer.y;
        const d = Math.hypot(dx, dy) || 1;
        if (d < reach) {
          const force = (1 - d / reach) * size * 0.9;
          b.vx += (dx / d) * force;
          b.vy += (dy / d) * force;
          b.hit = 1;
        }
        b.vx = (b.vx - b.x * 0.06) * 0.86;
        b.vy = (b.vy - b.y * 0.06) * 0.86;
        b.x += b.vx;
        b.y += b.vy;
        b.hit *= 0.975;
        if (Math.abs(b.x) + Math.abs(b.y) + b.hit > 0.05) busy = true;
        ctx.fillStyle = COLOURS[b.hit > 0.12 ? b.c : 0];
        ctx.fillRect(hx + b.x, hy + b.y, size * 0.9, size * 0.9);
      }
      return busy;
    };
    const loop = () => {
      frame = paint() && visible ? requestAnimationFrame(loop) : 0;
    };
    const wake = () => {
      if (!frame && visible && !still) frame = requestAnimationFrame(loop);
    };
    const move = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      pointer.x = event.clientX - box.left;
      pointer.y = event.clientY - box.top;
      wake();
    };
    const leave = () => {
      pointer.x = pointer.y = -9999;
      wake();
    };
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerdown", move);
    canvas.addEventListener("pointerleave", leave);
    const watch = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      wake();
    });
    watch.observe(canvas);
    const resize = new ResizeObserver(measure);
    resize.observe(canvas);
    return () => {
      cancelAnimationFrame(frame);
      watch.disconnect();
      resize.disconnect();
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerdown", move);
      canvas.removeEventListener("pointerleave", leave);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="block w-full touch-pan-y" style={{ aspectRatio: "105 / 27" }} />;
}
