"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FiCheck, FiPlus } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { saveBrief } from "@/lib/brief";
import { COLOURS, EXTRAS, KINDS, listWords, type Extra, type Kind } from "./builderOptions";
import Preview from "./Preview";

export default function Builder() {
  const router = useRouter();
  const [kind, setKind] = useState<Kind>("website");
  const [name, setName] = useState("");
  const [colour, setColour] = useState(COLOURS[0]);
  const [extras, setExtras] = useState<Extra[]>(["booking"]);

  const chosen = KINDS.find((k) => k.id === kind)!;
  const shownName = name.trim() || "Your Business";
  const wanted = listWords(EXTRAS.filter((e) => extras.includes(e.id)).map((e) => e.brief));
  const request = `${chosen.noun}${name.trim() ? ` for ${name.trim()}` : ""} in ${colour.name}${wanted ? `, with ${wanted}` : ""}`;
  const message = `Hello Nevara, I would like ${request}.`;

  const toggle = (id: Extra) => setExtras((old) => (old.includes(id) ? old.filter((e) => e !== id) : [...old, id]));

  const askForQuote = () => {
    saveBrief({ service: chosen.service, message });
    router.push("/contact");
  };

  const option = (on: boolean) =>
    `flex min-h-12 items-center gap-2 rounded-xl border-2 px-4 font-semibold transition-colors ${on ? "border-nevara bg-nevara text-white" : "border-line bg-paper text-ink hover:border-nevara"}`;

  return (
    <section id="build" className="scroll-mt-[-70px] bg-soft py-16 md:py-20">
      <div className="wrap">
        <h2 className="display text-[clamp(38px,5.6vw,80px)]">Build yours in 30 seconds</h2>
        <p className="mt-4 max-w-[52ch] text-lg text-muted">Type your business name, switch things on, and try the buttons in the preview. When it feels right, send it to us.</p>

        <div className="mt-8 grid items-start gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14">
          <div className="flex min-w-0 flex-col gap-7">
            <div>
              <label htmlFor="business" className="mb-2 block font-semibold">Your business name</label>
              <input
                id="business"
                value={name}
                maxLength={28}
                onChange={(event) => setName(event.target.value)}
                placeholder="Type it here"
                autoComplete="organization"
                className="display w-full rounded-xl border-2 border-ink bg-paper px-4 py-3 text-2xl text-ink placeholder:text-muted"
              />
            </div>
            <fieldset>
              <legend className="mb-2 font-semibold">What do you need?</legend>
              <div className="flex flex-wrap gap-2">
                {KINDS.map((k) => (
                  <button key={k.id} type="button" aria-pressed={kind === k.id} onClick={() => setKind(k.id)} className={option(kind === k.id)}>{k.label}</button>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend className="mb-2 font-semibold">Your colour</legend>
              <div className="flex flex-wrap gap-2.5">
                {COLOURS.map((c) => (
                  <button key={c.name} type="button" aria-label={c.name} aria-pressed={colour.name === c.name} onClick={() => setColour(c)} className="grid size-12 place-items-center rounded-xl text-xl transition-transform hover:scale-110" style={{ background: c.value, color: c.text }}>
                    {colour.name === c.name && <FiCheck strokeWidth={3} />}
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend className="mb-2 font-semibold">Add to it</legend>
              <div className="flex flex-wrap gap-2">
                {EXTRAS.map((e) => {
                  const on = extras.includes(e.id);
                  return (
                    <button key={e.id} type="button" aria-pressed={on} onClick={() => toggle(e.id)} className={option(on)}>
                      {on ? <FiCheck /> : <FiPlus />} {e.label}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          </div>

          <div className="min-w-0">
            <Preview kind={kind} name={shownName} colour={colour} extras={extras} />
            <div className="mt-6 flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
              <p className="max-w-[46ch]" aria-live="polite">
                <span className="font-semibold">You want {request}.</span> <span className="text-muted">{chosen.time}</span>
              </p>
              <div className="flex shrink-0 flex-wrap gap-3">
                <button type="button" onClick={askForQuote} className="btn btn-main">Get my free quote</button>
                <a href={`https://wa.me/923498476179?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer" className="btn btn-line"><FaWhatsapp /> WhatsApp</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
