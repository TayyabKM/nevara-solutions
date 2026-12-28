"use client";

import { useEffect, useRef, useState } from "react";

const QUESTIONS = [
  { ask: "What makes Nevara different?", answer: "We do the whole job. One team builds your product, adds AI and automation where it saves you time, and then helps you find customers." },
  { ask: "How do you stay up to date?", answer: "We build with modern tools such as Next.js, React and Firebase, the same kind of tools used by leading online products." },
  { ask: "How do I know it is working?", answer: "We set up tracking so you can see where your visitors come from and what they do, then we improve what matters." },
  { ask: "Can I pay in parts?", answer: "Yes. We offer interest free installment plans on selected projects. Tell us your budget and we will suggest a plan." },
  { ask: "What happens after launch?", answer: "We stay with you. Support, maintenance and updates keep your website, app or platform running smoothly." },
];

export default function NevaraGrowthChat() {
  const [asked, setAsked] = useState<number[]>([0]);
  const [typing, setTyping] = useState(false);
  const list = useRef<HTMLDivElement>(null);
  const timer = useRef<number>();

  useEffect(() => () => window.clearTimeout(timer.current), []);
  useEffect(() => {
    // Keep the newest message in view, inside the chat box only
    list.current?.scrollTo({ top: list.current.scrollHeight, behavior: "smooth" });
  }, [asked, typing]);

  const ask = (index: number) => {
    window.clearTimeout(timer.current);
    setAsked([...asked, index]);
    setTyping(true);
    timer.current = window.setTimeout(() => setTyping(false), 700);
  };
  const left = QUESTIONS.map((_, i) => i).filter((i) => !asked.includes(i));

  return (
    <section className="field-night py-20 md:py-28">
      <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] lg:gap-16">
        <div>
          <h2 className="display text-[clamp(36px,5.2vw,74px)]">Ask us anything</h2>
          <p className="mt-4 text-lg text-white/90">Tap a question to see our answer.</p>
          <div className="mt-7 flex flex-col items-start gap-2">
            {left.map((i) => (
              <button key={i} type="button" onClick={() => ask(i)} className="min-h-12 rounded-xl border-2 border-white/50 px-4 py-2 text-left text-lg font-semibold transition-colors hover:border-[#ffc727] hover:bg-[#ffc727] hover:text-[#16102b]">
                {QUESTIONS[i].ask}
              </button>
            ))}
            {left.length === 0 && <a href="https://wa.me/923498476179" target="_blank" rel="noopener noreferrer" className="btn btn-invert">Ask your own on WhatsApp</a>}
          </div>
        </div>
        <div ref={list} role="log" aria-label="Questions and answers" className="flex h-[460px] flex-col gap-3 overflow-y-auto rounded-3xl bg-white p-5 text-lg text-[#16102b] md:p-7">
          {asked.map((i, position) => {
            const waiting = typing && position === asked.length - 1;
            return (
              <div key={i} className="flex flex-col gap-3">
                <p className="max-w-[85%] self-end rounded-2xl rounded-br-sm bg-[#ffc727] px-4 py-3">{QUESTIONS[i].ask}</p>
                <p className="max-w-[85%] self-start rounded-2xl rounded-bl-sm bg-nevara px-4 py-3 text-white">{waiting ? "Typing..." : QUESTIONS[i].answer}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
