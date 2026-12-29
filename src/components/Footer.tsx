"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { navlinks } from "@/constants/navlinks";
import { saveBrief } from "@/lib/brief";
import ByteWord from "./ByteWord";
import Logo from "./Logo";

const IDEAS = ["a website for my clinic", "an online store", "a booking app", "more customers from Google"];

// These pages have their own way to get in touch
const PAGES_WITHOUT_FORM = ["/contact", "/customer-list-check"];

export default function Footer({ links }: { links: typeof navlinks }) {
  const showForm = !PAGES_WITHOUT_FORM.includes(usePathname());

  return (
    <footer className="field-violet overflow-hidden">
      <div className="wrap pt-16 md:pt-24">
        {showForm && <IdeaForm />}
        <ByteWord />
        <div className="flex flex-col gap-10 border-t border-white/30 py-10 md:flex-row md:justify-between">
          <div className="max-w-sm">
            <Logo onColour />
            <p className="mt-4 text-white/90">
              A software house in Pakistan working with startups and enterprises worldwide. Part of the{" "}
              <Link href="/mmt-group" className="font-semibold underline underline-offset-4">MMT Group</Link>, with MMT Consulting as our parent company.
            </p>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 content-start gap-x-12 gap-y-1">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="py-1.5 font-medium underline-offset-4 hover:underline">{link.name}</Link>
            ))}
          </nav>
          <div className="flex flex-col gap-1">
            <a href="mailto:info@nevarasolutions.com" className="py-1.5 font-medium underline-offset-4 hover:underline">info@nevarasolutions.com</a>
            <a href="https://wa.me/923498476179" target="_blank" rel="noopener noreferrer" className="py-1.5 font-medium underline-offset-4 hover:underline">WhatsApp</a>
            <a href="https://www.linkedin.com/company/nevara-solutions" target="_blank" rel="noopener noreferrer" className="py-1.5 font-medium underline-offset-4 hover:underline">LinkedIn</a>
          </div>
        </div>
        <p className="pb-8 pr-20 text-sm text-white/85">© 2026 Nevara Solutions. All rights reserved.</p>
      </div>
    </footer>
  );
}

function IdeaForm() {
  const router = useRouter();
  const [idea, setIdea] = useState("");

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (idea.trim()) saveBrief({ service: "", message: `I want to build ${idea.trim()}.` });
    router.push("/contact");
  };

  return (
    <form onSubmit={submit} className="mb-14 md:mb-20">
      <label htmlFor="idea" className="display block text-[clamp(38px,6.6vw,96px)]">I want to build</label>
      <div className="mt-4 flex flex-col gap-4 md:flex-row md:items-end">
        <input
          id="idea"
          value={idea}
          onChange={(event) => setIdea(event.target.value)}
          placeholder="type your idea here"
          autoComplete="off"
          className="display min-w-0 flex-1 rounded-none border-b-4 border-white bg-transparent pb-3 text-[clamp(26px,4.4vw,64px)] text-[#ffc727] placeholder:text-white/60 focus:outline-none"
        />
        <button type="submit" className="btn bg-[#ffc727] !text-lg text-[#16102b]">Get a free consultation</button>
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        {IDEAS.map((text) => (
          <button key={text} type="button" onClick={() => setIdea(text)} className="min-h-11 rounded-xl border border-white/50 px-4 transition-colors hover:bg-white hover:text-nevara">
            {text}
          </button>
        ))}
      </div>
    </form>
  );
}
