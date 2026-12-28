"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { FiArrowDown, FiArrowRight } from "react-icons/fi";
import Bytes from "@/components/bytes/Bytes";
import type { Layout } from "@/components/bytes/engine";

const CHAPTERS = [
  {
    tab: "Start",
    field: "violet",
    title: "Building your vision, one byte at a time",
    text: "We build custom websites, mobile apps, SaaS platforms and marketing that bring in customers. Pick what you need and watch it come together.",
  },
  {
    tab: "Website",
    field: "blue",
    title: "A website that turns visitors into customers",
    text: "Fast, custom designed and ready for Google. Built with React and Next.js, so it grows with your business or online store.",
    href: "/services/web-development",
    link: "See website development",
  },
  {
    tab: "App",
    field: "coral",
    title: "An app your customers keep on their phone",
    text: "One app for iPhone and Android, built with Flutter or React Native. Simple to use, and ready for many users.",
    href: "/services/app-development",
    link: "See app development",
  },
  {
    tab: "SaaS",
    field: "night",
    title: "Your own software product, from first version to launch",
    text: "Secure cloud software shaped around how you work, with an admin dashboard and connections to the tools you already use.",
    href: "/services/saas-product-development",
    link: "See SaaS development",
  },
  {
    tab: "Marketing",
    field: "sun",
    title: "Then we help people find you",
    text: "Search, paid ads and social media, planned with data. The goal is simple: more of the right people contacting you.",
    href: "/services/digital-marketing",
    link: "See digital marketing",
  },
] as const;

const layout = (width: number): Layout =>
  width < 1024 ? { x: 0, y: 0.32, w: 0.86, h: 0.44 } : { x: 0.46, y: -0.02, w: 0.5, h: 0.76 };

export default function Story() {
  const section = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  // How far the visitor has scrolled through the story: 0 is the first scene, 4 is the last
  const progress = useRef(() => {
    const box = section.current?.getBoundingClientRect();
    if (!box) return 0;
    const step = (box.height - window.innerHeight) / (CHAPTERS.length - 1);
    return Math.max(0, Math.min(CHAPTERS.length - 1, -box.top / step));
  }).current;

  useEffect(() => {
    const update = () => setActive(Math.round(progress()));
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [progress]);

  const goTo = (index: number) => {
    const el = section.current;
    if (!el) return;
    const step = (el.offsetHeight - window.innerHeight) / (CHAPTERS.length - 1);
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: el.offsetTop + step * index, behavior: calm ? "auto" : "smooth" });
  };

  return (
    <section ref={section} className="relative h-[560svh]" aria-label="What we build">
      <div className={`field-${CHAPTERS[active].field} sticky top-0 h-[100svh] touch-pan-y select-none overflow-hidden transition-colors duration-700`}>
        <Bytes shapes={["mark", "browser", "phone", "dashboard", "growth"]} layout={layout} progress={progress} />

        <div className="wrap pointer-events-none relative h-full">
          {CHAPTERS.map((chapter, index) => {
            const on = index === active;
            const Heading = index === 0 ? "h1" : "h2";
            return (
              <div
                key={chapter.tab}
                className={`absolute inset-x-[max(20px,4vw)] bottom-[104px] transition-all duration-500 lg:bottom-auto lg:top-1/2 lg:max-w-[600px] lg:-translate-y-1/2 ${
                  on ? "visible opacity-100" : `invisible opacity-0 ${index < active ? "max-lg:-translate-y-8 lg:-translate-y-[60%]" : "max-lg:translate-y-8 lg:-translate-y-[40%]"}`
                }`}
              >
                <Heading className={`display ${index === 0 ? "text-[clamp(40px,6.4vw,92px)]" : "text-[clamp(34px,4.9vw,70px)]"}`}>{chapter.title}</Heading>
                <p className="mt-6 max-w-[46ch] text-[17px] leading-relaxed opacity-90 md:text-xl md:leading-relaxed">{chapter.text}</p>
                <div className="pointer-events-auto mt-7 flex w-fit flex-wrap gap-3">
                  {"href" in chapter ? (
                    <Link href={chapter.href} className="btn btn-invert">
                      {chapter.link} <FiArrowRight />
                    </Link>
                  ) : (
                    <>
                      <a href="#build" className="btn btn-invert">Build yours now</a>
                      <button type="button" onClick={() => goTo(1)} className="btn btn-line max-sm:hidden">
                        Watch it come together <FiArrowDown />
                      </button>
                    </>
                  )}
                </div>
              </div>
            );
          })}

          <div role="group" aria-label="Choose what to build" className="pointer-events-auto absolute inset-x-[max(20px,4vw)] bottom-5 flex max-w-[600px] gap-1 max-lg:pr-16 md:gap-2">
            {CHAPTERS.map((chapter, index) => (
              <button
                key={chapter.tab}
                type="button"
                onClick={() => goTo(index)}
                aria-current={index === active ? "step" : undefined}
                className={`min-h-12 min-w-0 flex-1 border-t-4 pt-2 text-left text-[13px] font-semibold transition-opacity sm:text-base ${
                  index === active ? "border-current opacity-100" : "border-[color-mix(in_srgb,currentColor_35%,transparent)] opacity-90 hover:opacity-100"
                }`}
              >
                {chapter.tab}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
