"use client";

import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { PhoneInput } from "react-international-phone";
import "react-international-phone/style.css";
import { logEvent } from "firebase/analytics";
import { FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { FiMail } from "react-icons/fi";
import Bytes from "@/components/bytes/Bytes";
import { addDoc, analytics, collection, db, serverTimestamp } from "@/lib/firebase";
import { readBrief } from "@/lib/brief";
import getUserLocation from "@/utils/getUserLocation";
import "../index.css";

const SERVICES = [
  { value: "web-development", label: "Website or online store" },
  { value: "app-development", label: "Mobile app" },
  { value: "saas-product", label: "SaaS product" },
  { value: "digital-marketing", label: "Marketing and branding" },
  { value: "other", label: "Something else" },
];

const EMPTY = { name: "", email: "", phone: "", company: "", service: "", message: "", freeAudit: false };

export default function ContactPage() {
  return (
    <section className="field-sun relative overflow-hidden">
      <div className="wrap grid gap-10 pb-20 pt-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16 lg:pt-36">
        <div className="relative flex min-w-0 touch-pan-y select-none flex-col">
          <h1 className="display text-[clamp(40px,6vw,86px)]">Tell us what you want to build</h1>
          <p className="mt-5 max-w-[42ch] text-lg leading-relaxed">The first consultation is free. Interest free installment plans are available on selected projects.</p>
          <div className="relative my-6 min-h-[240px] flex-1 lg:min-h-[320px]">
            <Bytes shapes={["chat"]} layout={() => ({ x: 0, y: 0, w: 0.95, h: 1 })} />
          </div>
          <div className="flex flex-wrap gap-3">
            <a href="https://wa.me/923498476179" target="_blank" rel="noopener noreferrer" className="btn btn-invert"><FaWhatsapp /> WhatsApp</a>
            <a href="mailto:info@nevarasolutions.com" className="btn btn-line"><FiMail /> Email</a>
            <a href="https://www.linkedin.com/company/nevara-solutions" target="_blank" rel="noopener noreferrer" className="btn btn-line"><FaLinkedinIn /> LinkedIn</a>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}

function ContactForm() {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const [started, setStarted] = useState(false);

  // Fill in what the visitor already chose in the builder or typed in the footer
  useEffect(() => {
    const brief = readBrief();
    if (brief) setForm((old) => ({ ...old, service: brief.service || old.service, message: brief.message || old.message }));
  }, []);

  const change = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setForm((old) => ({ ...old, [name]: value }));
    if (!started) {
      setStarted(true);
      if (analytics) logEvent(analytics, "contact_form_start");
    }
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setStatus("sending");
    try {
      const location = await getUserLocation();
      if (analytics) logEvent(analytics, "contact_form_submit", { service: form.service });
      await addDoc(collection(db, "contact_submissions"), { ...form, timestamp: serverTimestamp(), location });
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, location }),
      });
      const data = await response.json();
      if (!response.ok || !data.success) throw new Error("The email could not be sent");
      setStatus("sent");
      setForm(EMPTY);
    } catch (error) {
      console.error("Contact form error:", error);
      setStatus("failed");
    }
  };

  const field = "w-full rounded-xl border-2 border-line bg-paper px-4 py-3 text-[17px] text-ink outline-none transition-colors placeholder:text-muted focus:border-nevara";
  const card = "rounded-3xl bg-paper p-5 text-ink shadow-[0_30px_60px_-30px_rgba(60,40,0,0.6)] sm:p-8";

  if (status === "sent") {
    return (
      <div className={`${card} flex flex-col justify-center self-center`} role="status">
        <h2 className="display text-4xl md:text-5xl">Thank you, we have your message</h2>
        <p className="mt-4 text-lg text-muted">We will reply by email. If it is urgent, message us on WhatsApp.</p>
        <button type="button" onClick={() => setStatus("idle")} className="btn btn-line mt-6 self-start">Send another message</button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className={`${card} flex min-w-0 flex-col gap-5`}>
      <fieldset>
        <legend className="mb-2 font-semibold">What do you need?</legend>
        <div className="flex flex-wrap gap-2">
          {SERVICES.map((service) => {
            const on = form.service === service.value;
            return (
              <button
                key={service.value}
                type="button"
                aria-pressed={on}
                onClick={() => setForm((old) => ({ ...old, service: on ? "" : service.value }))}
                className={`min-h-12 rounded-xl border-2 px-4 font-semibold transition-colors ${on ? "border-nevara bg-nevara text-white" : "border-line hover:border-nevara"}`}
              >
                {service.label}
              </button>
            );
          })}
        </div>
      </fieldset>
      <div>
        <label htmlFor="message" className="mb-2 block font-semibold">Your idea</label>
        <textarea id="message" name="message" value={form.message} onChange={change} required rows={4} placeholder="A few words are enough" className={field} />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block font-semibold">Name</label>
          <input id="name" name="name" value={form.name} onChange={change} required autoComplete="name" className={field} />
        </div>
        <div>
          <label htmlFor="email" className="mb-2 block font-semibold">Email</label>
          <input id="email" type="email" name="email" value={form.email} onChange={change} required autoComplete="email" className={field} />
        </div>
        <div>
          <label htmlFor="phone" className="mb-2 block font-semibold">Phone (optional)</label>
          <PhoneInput defaultCountry="us" value={form.phone} onChange={(phone) => setForm((old) => ({ ...old, phone }))} inputProps={{ id: "phone", autoComplete: "tel" }} className="site-phone" />
        </div>
        <div>
          <label htmlFor="company" className="mb-2 block font-semibold">Company (optional)</label>
          <input id="company" name="company" value={form.company} onChange={change} autoComplete="organization" className={field} />
        </div>
      </div>
      <label className="flex min-h-11 cursor-pointer items-center gap-3">
        <input type="checkbox" checked={form.freeAudit} onChange={(event) => setForm((old) => ({ ...old, freeAudit: event.target.checked }))} className="size-6 shrink-0 accent-nevara" />
        I would like a free audit of my website or app
      </label>
      {status === "failed" && (
        <p role="alert" className="rounded-xl bg-[#ffe1da] p-4 text-[#7a1f0a]">
          Your message was not sent. Your answers are still here, so please try again, or reach us on WhatsApp.
        </p>
      )}
      <button type="submit" disabled={status === "sending"} className="btn btn-main w-full !text-lg disabled:opacity-70">
        {status === "sending" ? "Sending..." : "Send and get a free consultation"}
      </button>
    </form>
  );
}
