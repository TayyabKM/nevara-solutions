"use client";

import { useState } from "react";

const STEPS = [
  { name: "Kickoff", title: "We listen, then we agree", text: "We talk through your idea in detail and sign the contract, so your vision and our plan match from day one." },
  { name: "Plan", title: "You see the plan before we build", text: "We write down everything the project needs, set milestones and agree on dates that keep it on track." },
  { name: "Build", title: "It takes shape, and you see it happen", text: "Our team builds your product and sends you regular updates, with quality checks along the way." },
  { name: "Launch", title: "Tested, polished and live", text: "We test everything, make it fast and help you put it live without the stress." },
  { name: "Aftercare", title: "We stay after launch", text: "Support continues once you are live, so things keep running smoothly." },
  { name: "Get found", title: "People start finding you", text: "Search and paid ad campaigns bring in people who are already looking for what you sell." },
  { name: "Grow", title: "Your brand gets known", text: "If you want it, we run your social media and build a brand people remember." },
];

export default function Process() {
  const [step, setStep] = useState(0);
  const current = STEPS[step];

  return (
    <section className="field-blue py-16 md:py-20">
      <div className="wrap">
        <h2 className="display text-[clamp(38px,5.6vw,80px)]">Drag to watch your project grow</h2>
        <div className="mt-8 grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
          <Picture step={step} />
          <div className="lg:min-h-[250px]" aria-live="polite">
            <h3 className="display text-[clamp(28px,3.4vw,48px)] text-[#ffc727]">{current.title}</h3>
            <p className="mt-4 max-w-[46ch] text-lg leading-relaxed text-white/90 md:text-xl md:leading-relaxed">{current.text}</p>
          </div>
        </div>
        <div className="mt-6">
          <label htmlFor="project-step" className="sr-only">Project step</label>
          <input
            id="project-step"
            type="range"
            min={0}
            max={STEPS.length - 1}
            step={1}
            value={step}
            aria-valuetext={current.name}
            onChange={(event) => setStep(Number(event.target.value))}
            className="project-range w-full"
            style={{ "--done": `${(step / (STEPS.length - 1)) * 100}%` } as React.CSSProperties}
          />
          <div className="mt-2 flex justify-between">
            {STEPS.map((s, i) => (
              <button key={s.name} type="button" onClick={() => setStep(i)} aria-current={i === step ? "step" : undefined} className={`min-h-11 text-[15px] font-semibold md:text-lg ${i === step ? "text-[#ffc727]" : "text-white/80 hover:text-white max-md:sr-only"}`}>
                {s.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Picture({ step }: { step: number }) {
  // Each layer appears at one step and can leave at a later one
  const layer = (from: number, to = 9, move = "translateY(14px)") => ({
    opacity: step >= from && step <= to ? 1 : 0,
    transform: step >= from && step <= to ? "none" : move,
    transition: "opacity .45s, transform .55s cubic-bezier(.2,.8,.2,1)",
    transformBox: "fill-box" as const,
    transformOrigin: "center",
  });
  const line = { fill: "none", stroke: "#7fd0ff", strokeWidth: 3, strokeDasharray: "9 7" };

  return (
    <svg viewBox="0 0 600 420" className="mx-auto max-h-[52vh] w-full" role="img" aria-label={`Picture of the project at this step: ${STEPS[step].name}`}>
      <rect width="600" height="420" rx="24" fill="#083c80" />

      <g style={layer(0, 0)}>
        <rect x="196" y="56" width="228" height="308" rx="10" fill="#0d0820" transform="translate(10 12)" />
        <rect x="190" y="50" width="228" height="308" rx="10" fill="#fff" />
        <rect x="216" y="80" width="120" height="16" rx="3" fill="#16102b" />
        {[118, 138, 158, 178, 208, 228].map((y, i) => <rect key={y} x="216" y={y} width={i % 3 === 2 ? 110 : 176} height="8" rx="3" fill="#cfc8e2" />)}
        <path d="M218 306c14-34 24-30 20-6s12 14 20-4 14-10 14 2 14 8 26-4 20-2 30 2" fill="none" stroke="#5a1fe0" strokeWidth="5" strokeLinecap="round" />
        <rect x="216" y="324" width="136" height="3" fill="#16102b" />
        <g transform="rotate(38 372 270)"><rect x="362" y="180" width="20" height="92" rx="4" fill="#ff6440" /><path d="M362 272h20l-10 24z" fill="#ffc727" /></g>
      </g>

      <g style={layer(1, 2)}>
        {Array.from({ length: 13 }, (_, i) => <path key={i} d={`M${40 + i * 43} 30v360`} stroke="#fff" strokeOpacity=".09" />)}
        {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M30 ${40 + i * 43}h540`} stroke="#fff" strokeOpacity=".09" />)}
        <rect x="70" y="50" width="460" height="320" rx="12" {...line} />
        <path d="M70 90h460" {...line} />
        <rect x="100" y="120" width="190" height="60" {...line} /><rect x="100" y="198" width="100" height="36" {...line} /><rect x="330" y="118" width="170" height="122" {...line} />
        {[100, 240, 380].map((x) => <rect key={x} x={x} y="268" width="120" height="78" {...line} />)}
      </g>
      <g style={layer(1, 1)}>
        {[[100, "#ffc727"], [240, "#ff6440"], [380, "#7be8bd"]].map(([x, c]) => <g key={x} transform={`translate(${x} 240)`}><path d="M0 0v44" stroke="#fff" strokeWidth="4" /><path d="M2 0h34l-9 10 9 10H2z" fill={c as string} /></g>)}
      </g>

      <g style={layer(2)}>
        <rect x="70" y="50" width="460" height="320" rx="12" fill="#fff" />
        <path d="M82 50h436a12 12 0 0112 12v28H70V62a12 12 0 0112-12z" fill="#5a1fe0" />
        <circle cx="92" cy="70" r="6" fill="#ff6440" /><circle cx="112" cy="70" r="6" fill="#ffc727" /><circle cx="132" cy="70" r="6" fill="#7be8bd" />
        <rect x="100" y="122" width="190" height="22" rx="4" fill="#16102b" /><rect x="100" y="152" width="140" height="22" rx="4" fill="#16102b" />
      </g>
      <g style={layer(2, 2)}>
        <rect x="100" y="198" width="100" height="36" {...line} stroke="#5a1fe0" /><rect x="330" y="118" width="170" height="122" {...line} stroke="#5a1fe0" />
        {[100, 240, 380].map((x) => <rect key={x} x={x} y="268" width="120" height="78" {...line} stroke="#5a1fe0" />)}
        <path d="M330 240v-60h60v60z" fill="#7fd0ff" /><rect x="100" y="268" width="120" height="78" fill="#ffc727" />
      </g>
      <g style={layer(3)}>
        <rect x="100" y="196" width="112" height="40" rx="8" fill="#ff6440" /><rect x="118" y="212" width="76" height="8" rx="3" fill="#16102b" />
        <clipPath id="scene"><rect x="330" y="116" width="172" height="126" rx="12" /></clipPath>
        <g clipPath="url(#scene)"><rect x="330" y="116" width="172" height="126" fill="#9bdcff" /><circle cx="460" cy="152" r="17" fill="#ffc727" /><path d="M330 214c40-50 70-40 96-14s50 0 76-22v64H330z" fill="#8a5cf5" /><path d="M330 230c50-30 80-20 104-6s44 0 68-12v30H330z" fill="#3a12a8" /></g>
        {[[100, "#ffc727"], [240, "#7be8bd"], [380, "#ff9c84"]].map(([x, c]) => <g key={x}><rect x={x} y="268" width="122" height="80" rx="10" fill="#f0ecfb" /><rect x={Number(x) + 12} y="280" width="34" height="34" rx="8" fill={c as string} /><rect x={Number(x) + 56} y="284" width="50" height="8" rx="3" fill="#16102b" /><rect x={Number(x) + 56} y="300" width="36" height="7" rx="3" fill="#a99bd0" /><rect x={Number(x) + 12} y="326" width="90" height="7" rx="3" fill="#cfc8e2" /></g>)}
      </g>
      <g style={layer(3, 3, "scale(.4)")}>
        <rect x="430" y="22" width="130" height="54" rx="14" fill="#ffc727" /><circle cx="458" cy="49" r="8" fill="#0b7a4b" /><text x="476" y="58" fontSize="26" fontWeight="700" fill="#16102b">Live</text>
      </g>
      <g style={layer(4, 4, "scale(.5)")}>
        <path d="M480 232l74 26v52c0 48-32 74-74 92-42-18-74-44-74-92v-52z" fill="#0d0820" transform="translate(6 -4)" />
        <path d="M480 222l74 26v52c0 48-32 74-74 92-42-18-74-44-74-92v-52z" fill="#7be8bd" /><path d="M446 306l24 26 46-52" fill="none" stroke="#16102b" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g style={layer(5, 5)}>
        <rect x="36" y="150" width="420" height="230" rx="16" fill="#0d0820" transform="translate(8 10)" /><rect x="36" y="150" width="420" height="230" rx="16" fill="#fff" />
        <rect x="60" y="172" width="372" height="44" rx="22" fill="#f0ecfb" /><circle cx="86" cy="193" r="9" fill="none" stroke="#16102b" strokeWidth="4" /><path d="M93 200l8 8" stroke="#16102b" strokeWidth="4" strokeLinecap="round" /><rect x="112" y="189" width="150" height="10" rx="4" fill="#595170" />
        <rect x="52" y="232" width="388" height="58" rx="10" fill="#ffc727" /><rect x="68" y="246" width="170" height="12" rx="4" fill="#5a1fe0" /><rect x="68" y="266" width="270" height="8" rx="3" fill="#16102b" /><text x="372" y="271" fontSize="24" fontWeight="700" fill="#16102b">You</text>
        {[306, 344].map((y) => <g key={y}><rect x="68" y={y} width="130" height="10" rx="4" fill="#a99bd0" /><rect x="68" y={y + 16} width="240" height="7" rx="3" fill="#dcd6ec" /></g>)}
      </g>
      <g style={layer(6, 6, "scale(.7)")}>
        {[[24, 190, "#ff6440", -7], [226, 226, "#ffc727", 3], [430, 176, "#7fd0ff", 8]].map(([x, y, c, r]) => (
          <g key={x} transform={`rotate(${r} ${Number(x) + 74} ${Number(y) + 85})`}>
            <rect x={x} y={y} width="148" height="170" rx="14" fill="#0d0820" transform="translate(6 8)" /><rect x={x} y={y} width="148" height="170" rx="14" fill="#fff" />
            <circle cx={Number(x) + 22} cy={Number(y) + 20} r="9" fill="#5a1fe0" /><rect x={Number(x) + 38} y={Number(y) + 16} width="60" height="8" rx="3" fill="#16102b" />
            <rect x={Number(x) + 10} y={Number(y) + 38} width="128" height="88" rx="8" fill={c as string} />
            <path d={`M${Number(x) + 24} ${Number(y) + 158}c-18-12-12-24-3-21l3 3 3-3c9-3 15 9-3 21z`} fill="#d9264a" /><rect x={Number(x) + 46} y={Number(y) + 142} width="70" height="8" rx="3" fill="#cfc8e2" />
          </g>
        ))}
      </g>
    </svg>
  );
}
