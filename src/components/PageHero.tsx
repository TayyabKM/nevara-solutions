"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import Bytes from "./bytes/Bytes";
import type { Layout } from "./bytes/engine";
import type { ShapeName } from "./bytes/shapes";

export type Field = "violet" | "blue" | "coral" | "night" | "sun";

const layout = (width: number): Layout =>
  width < 1024 ? { x: 0, y: 0.4, w: 0.8, h: 0.42 } : { x: 0.48, y: -0.06, w: 0.44, h: 0.74 };

interface Props {
  title: ReactNode;
  text: ReactNode;
  shape: ShapeName;
  field: Field;
  action?: { label: string; href: string } | null;
  second?: { label: string; href: string };
}

export default function PageHero({ title, text, shape, field, action = { label: "Start your project", href: "/contact" }, second }: Props) {
  return (
    <section className={`field-${field} relative flex min-h-[92svh] touch-pan-y select-none items-end overflow-hidden lg:items-center`}>
      <Bytes shapes={[shape]} layout={layout} />
      <div className="wrap pointer-events-none relative pb-14 pt-[46svh] lg:py-36">
        <div className="max-w-[560px] [&_a]:pointer-events-auto">
          <h1 className="display text-[clamp(38px,5.4vw,76px)]">{title}</h1>
          <p className="mt-5 max-w-[50ch] text-lg leading-relaxed opacity-90">{text}</p>
          {(action || second) && (
            <div className="mt-8 flex flex-wrap gap-3">
              {action && <Link href={action.href} className="btn btn-invert">{action.label}</Link>}
              {second && (
                <Link href={second.href} className="btn btn-line" {...(second.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                  {second.label}
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
