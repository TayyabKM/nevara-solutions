"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

const LOGOS = [
  { src: "/amazlogo.svg", alt: "Amaz" },
  { src: "/rockylogo.svg", alt: "Rocky's Worldwide Chauffeured Transportation" },
  { src: "/qiblalogo.svg", alt: "Qibla Schools" },
  { src: "/dr-logo.svg", alt: "Dr. Donna" },
  { src: "/p8ball.svg", alt: "P8 Ball" },
  { src: "/pvplogo.svg", alt: "PVP" },
];

export function Logos() {
  return (
    <section className="py-12 md:py-16" aria-label="Our clients">
      <div className="wrap grid grid-cols-2 place-items-center gap-x-8 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
        {LOGOS.map((logo) => <Image key={logo.src} src={logo.src} alt={logo.alt} width={170} height={80} className="theme-logo h-16 w-full object-contain md:h-20" />)}
      </div>
    </section>
  );
}

const REVIEWS = [
  { name: "Mr. Teddy", company: "Rocky's Worldwide Chauffeured Transportation", quote: "Working with Nevara's team has been a game-changer for my business. Their expertise, creativity, and commitment to excellence helped turn my vision into reality." },
  { name: "Dr. Donna", company: "Psychologist based in Utah", quote: "Nevara's Team have been so wonderful to work with. They are progressive with their ideas, timely in responsiveness, and growth oriented." },
  { name: "Mr. Aslam Sharif", company: "Qibla Schools", quote: "Their innovative approach, seamless communication, and dedication to delivering top-tier solutions have made a significant impact on our school's digital growth." },
];

export function Reviews() {
  const [index, setIndex] = useState(0);
  return (
    <section className="field-coral py-20 md:py-28">
      <div className="wrap">
        <h2 className="text-xl font-semibold">What our clients say</h2>
        {/* All quotes share one grid cell, so the section keeps its height when you switch */}
        <div className="mt-6 grid">
          {REVIEWS.map((review, i) => (
            <blockquote key={review.name} className={`display col-start-1 row-start-1 max-w-[24ch] text-[clamp(28px,4.7vw,66px)] !leading-[1.08] transition-all duration-500 ${i === index ? "" : "invisible translate-y-5 opacity-0"}`}>
              “{review.quote}”
            </blockquote>
          ))}
        </div>
        <div className="mt-10 grid gap-3 md:grid-cols-3">
          {REVIEWS.map((review, i) => (
            <button key={review.name} type="button" aria-pressed={i === index} onClick={() => setIndex(i)} className={`rounded-xl border-2 border-[#16102b] p-4 text-left transition-colors ${i === index ? "bg-[#16102b] text-white" : "hover:bg-[#16102b]/10"}`}>
              <span className="block text-lg font-bold">{review.name}</span>
              <span className="block">{review.company}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Trust() {
  return (
    <section className="py-20 md:py-28">
      <div className="wrap grid items-center gap-12 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <h2 className="display text-[clamp(34px,4.8vw,68px)]">A growing team with a strong group behind it</h2>
          <p className="mt-5 max-w-[56ch] text-lg leading-relaxed text-muted">
            Nevara Solutions is part of the MMT Group. Our parent company, MMT Consulting, works on data, reporting and AI. So when your product is live, the same group can help you understand your numbers.
          </p>
          <Link href="/mmt-group" className="btn btn-line mt-7">Meet the MMT Group <FiArrowRight /></Link>
        </div>
        <div className="grid grid-cols-[1fr_auto] items-center gap-8 lg:justify-self-end">
          <p className="max-w-[24ch] text-lg">See our agency profile on DesignRush, the marketplace that connects brands with agencies.</p>
          <a href="https://www.designrush.com/agency/profile/nevara-solutions" target="_blank" rel="noopener noreferrer" className="transition-transform hover:-translate-y-1">
            <img src="/designrush.svg" width={150} height={201} loading="lazy" alt="Nevara Solutions on DesignRush" />
          </a>
        </div>
      </div>
    </section>
  );
}
