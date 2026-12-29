"use client";

import { useState, type CSSProperties } from "react";
import { FiBarChart2, FiCalendar, FiCheck, FiHome, FiMessageCircle, FiSend, FiShoppingBag, FiUser, FiX } from "react-icons/fi";
import type { Extra, Kind } from "./builderOptions";

const WORDS = {
  en: {
    dir: "ltr", hello: (n: string) => `Welcome to ${n}`, line: "Everything you need, in one simple place.", start: "Get started", menu: ["About", "Services", "Contact"],
    book: "Pick a time", booked: (t: string) => `Booked for ${t}`, pay: "Pay by card", paid: "Payment received", chat: "Hi! How can we help?", me: "Are you open today?", reply: "Yes, until 8 this evening.", type: "Ask a question",
    add: "Add", basket: "Basket", items: ["Classic", "Weekend", "Limited"], appHi: "Good morning", next: "Your week at a glance", kpis: ["Customers", "Orders", "Open tasks"], week: "Orders this week",
  },
  ar: {
    dir: "rtl", hello: (n: string) => `أهلا بكم في ${n}`, line: "كل ما تحتاجه في مكان واحد وبسيط.", start: "ابدأ الآن", menu: ["من نحن", "خدماتنا", "تواصل معنا"],
    book: "اختر الوقت", booked: (t: string) => `تم الحجز الساعة ${t}`, pay: "ادفع بالبطاقة", paid: "تم استلام الدفع", chat: "مرحبا! كيف يمكننا مساعدتك؟", me: "هل أنتم مفتوحون اليوم؟", reply: "نعم، حتى الثامنة مساء.", type: "اكتب سؤالك",
    add: "أضف", basket: "السلة", items: ["كلاسيك", "ويكند", "إصدار محدود"], appHi: "صباح الخير", next: "أسبوعك في لمحة", kpis: ["العملاء", "الطلبات", "المهام"], week: "طلبات هذا الأسبوع",
  },
};
const TIMES = ["10:00", "11:30", "14:00", "16:30"];
const WEEK = [34, 52, 41, 66, 58, 83, 74];

interface Props {
  kind: Kind;
  name: string;
  colour: { value: string; text: string };
  extras: Extra[];
}

/** A small working example of the visitor's own product. Nothing here is sent anywhere. */
export default function Preview({ kind, name, colour, extras }: Props) {
  const [arabic, setArabic] = useState(false);
  const [time, setTime] = useState("");
  const [paid, setPaid] = useState(false);
  const [chat, setChat] = useState<"closed" | "open" | "asked">("closed");
  const [basket, setBasket] = useState(0);
  const [day, setDay] = useState(5);

  const has = (extra: Extra) => extras.includes(extra);
  const w = WORDS[has("arabic") && arabic ? "ar" : "en"];
  const dark = has("dark");
  const phone = kind === "app";
  const style = {
    "--c": colour.value,
    "--ct": colour.text,
    "--p": dark ? "#14111f" : "#ffffff",
    "--t": dark ? "#f4f1ff" : "#1b1730",
    "--s": dark ? "#262137" : "#f1eff7",
    "--m": dark ? "#b7b0cb" : "#5f5876",
  } as CSSProperties;

  const solid = "rounded-lg bg-[var(--c)] font-semibold text-[var(--ct)]";
  const card = "rounded-xl bg-[var(--s)]";

  const scene = (
    <svg viewBox="0 0 200 120" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
      <rect width="200" height="120" fill="var(--c)" />
      <rect width="200" height="120" fill={dark ? "#000" : "#fff"} opacity={dark ? 0.35 : 0.55} />
      <circle cx="146" cy="38" r="17" fill={dark ? "#fff" : "#fffbe6"} />
      <path d="M0 88C34 50 62 58 92 78s70 8 108-20v62H0z" fill="var(--c)" opacity=".6" />
      <path d="M0 104c40-26 74-22 104-8s62 6 96-10v34H0z" fill="var(--c)" />
    </svg>
  );

  const booking = has("booking") && (
    <div className={`${card} p-3`}>
      <p className="mb-2 flex items-center gap-2 text-sm font-semibold"><FiCalendar /> {time ? w.booked(time) : w.book}</p>
      <div className="grid grid-cols-4 gap-1.5" dir="ltr">
        {TIMES.map((t) => (
          <button key={t} type="button" onClick={() => setTime(t)} aria-pressed={time === t} className={`min-h-10 rounded-lg text-[13px] font-medium ${time === t ? "bg-[var(--c)] text-[var(--ct)]" : "bg-[var(--p)]"}`}>
            {t}
          </button>
        ))}
      </div>
    </div>
  );

  const payment = has("payments") && (
    <div className={`${card} flex items-center gap-3 p-3`}>
      <div className="h-9 w-14 shrink-0 rounded-md bg-[var(--c)] p-1.5"><div className="h-2 w-3 rounded-sm bg-[var(--ct)] opacity-80" /></div>
      <button type="button" onClick={() => setPaid(!paid)} className={`${solid} flex min-h-10 flex-1 items-center justify-center gap-2 px-2 text-sm`}>
        {paid ? <><FiCheck /> {w.paid}</> : w.pay}
      </button>
    </div>
  );

  const added = (booking || payment) && <div className={`grid gap-2.5 ${booking && payment && !phone ? "sm:grid-cols-2" : ""}`}>{booking}{payment}</div>;

  const bodies: Record<Kind, JSX.Element> = {
    website: (
      <div className="flex flex-1 flex-col gap-4">
        <div className="grid flex-1 items-center gap-4 sm:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="font-display text-[clamp(26px,3vw,38px)] font-bold leading-[1.05] [overflow-wrap:anywhere]">{w.hello(name)}</p>
            <p className="mt-2 text-[15px] text-[var(--m)]">{w.line}</p>
            <span className={`${solid} mt-4 inline-block px-4 py-2.5 text-sm`}>{w.start}</span>
          </div>
          <div className="h-36 overflow-hidden rounded-2xl sm:h-full sm:min-h-44">{scene}</div>
        </div>
        {added}
      </div>
    ),
    store: (
      <div className="flex flex-1 flex-col gap-4">
        <p className="font-display text-[clamp(22px,2.4vw,30px)] font-bold leading-tight [overflow-wrap:anywhere]">{w.hello(name)}</p>
        <div className="grid flex-1 grid-cols-3 gap-2.5">
          {w.items.map((item, i) => (
            <div key={item} className={`${card} flex flex-col p-2`}>
              <div className="grid min-h-24 flex-1 place-items-center rounded-lg bg-[var(--p)]">
                <svg viewBox="0 0 60 60" className="h-20 w-20" aria-hidden="true">
                  {i === 0 && <><path d="M14 26h32l4 28H10z" fill="var(--c)" /><path d="M21 28v-8a9 9 0 0118 0v8" fill="none" stroke="var(--t)" strokeWidth="3" /></>}
                  {i === 1 && <><path d="M12 16l12-6c2 5 10 5 12 0l12 6 5 12-9 3v21H16V31l-9-3z" fill="var(--c)" /><path d="M16 38h28v5H16z" fill="var(--p)" opacity=".7" /></>}
                  {i === 2 && <><path d="M8 40c8 0 12-6 14-14l8 4c2 8 10 10 20 11 4 1 4 9 0 9H8z" fill="var(--c)" /><path d="M6 50h48v5H6z" fill="var(--t)" /></>}
                </svg>
              </div>
              <p className="mt-2 truncate text-[13px] font-semibold">{item}</p>
              <button type="button" onClick={() => setBasket(basket + 1)} className={`${solid} mt-1.5 min-h-10 text-[13px]`}>{w.add}</button>
            </div>
          ))}
        </div>
        {added}
      </div>
    ),
    app: (
      <div className="flex flex-1 flex-col gap-3">
        <div className="rounded-2xl bg-[var(--c)] p-4 text-[var(--ct)]">
          <p className="text-sm">{w.appHi}</p>
          <p className="font-display text-2xl font-bold leading-tight [overflow-wrap:anywhere]">{name}</p>
        </div>
        <div className={`${card} p-3`}>
          <p className="mb-2 text-[13px] font-semibold">{w.next}</p>
          <div className="flex h-16 items-end gap-1.5">{WEEK.map((v, i) => <div key={i} className="flex-1 rounded-t bg-[var(--c)]" style={{ height: `${v}%`, opacity: i === 5 ? 1 : 0.45 }} />)}</div>
        </div>
        {added || <div className="min-h-28 flex-1 overflow-hidden rounded-2xl">{scene}</div>}
        <div className="mt-auto flex justify-around pt-1 text-xl text-[var(--m)]"><FiHome className="text-[var(--t)]" /><FiCalendar /><FiMessageCircle /><FiUser /></div>
      </div>
    ),
    saas: (
      <div className="flex flex-1 gap-4">
        <div className="flex w-11 shrink-0 flex-col items-center gap-4 rounded-xl bg-[var(--c)] py-4 text-lg text-[var(--ct)]"><FiHome /><FiBarChart2 /><FiCalendar /><FiUser /></div>
        <div className="flex min-w-0 flex-1 flex-col gap-3">
          <div className="grid grid-cols-3 gap-2">
            {w.kpis.map((label, i) => (
              <div key={label} className={`${card} p-2.5`}><p className="truncate text-[13px] text-[var(--m)]">{label}</p><p className="text-xl font-bold">{[248, WEEK[day], 12][i]}</p></div>
            ))}
          </div>
          <div className={`${card} flex min-h-40 flex-1 flex-col p-3`}>
            <p className="text-[13px] font-semibold">{w.week}: {WEEK[day]}</p>
            <div className="mt-2 flex flex-1 items-end gap-2">
              {WEEK.map((v, i) => (
                <button key={i} type="button" aria-label={`Day ${i + 1}: ${v}`} onMouseEnter={() => setDay(i)} onFocus={() => setDay(i)} onClick={() => setDay(i)} className="flex h-full min-h-24 flex-1 items-end">
                  <span className="block w-full rounded-t-md bg-[var(--c)] transition-opacity" style={{ height: `${v}%`, opacity: day === i ? 1 : 0.45 }} />
                </button>
              ))}
            </div>
          </div>
          {added}
        </div>
      </div>
    ),
  };

  return (
    <div style={style} className={`relative mx-auto flex flex-col overflow-hidden bg-[var(--p)] text-[var(--t)] shadow-[0_30px_60px_-24px_rgba(20,8,70,0.55)] transition-colors duration-300 ${phone ? "min-h-[560px] w-full max-w-[310px] rounded-[40px] border-[9px] border-[#16102b]" : "min-h-[500px] w-full rounded-2xl"}`}>
      {phone ? (
        <div className="mx-auto h-5 w-24 rounded-b-xl bg-[#16102b]" />
      ) : (
        <div className="flex items-center gap-1.5 bg-[#16102b] px-4 py-3">
          {["#ff6440", "#ffc727", "#7be8bd"].map((c) => <span key={c} className="size-3 rounded-full" style={{ background: c }} />)}
          <span className="ml-3 truncate text-[13px] text-white/80">Sample preview</span>
        </div>
      )}
      <div dir={w.dir} className="flex flex-1 flex-col gap-4 p-4 md:p-5">
        <div className="flex min-h-10 items-center justify-between gap-3">
          <p className="flex min-w-0 items-center gap-2 font-bold">
            <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[var(--c)] uppercase text-[var(--ct)]">{[...name][0]}</span>
            {!phone && <span className="truncate">{name}</span>}
          </p>
          <div className="flex shrink-0 items-center gap-3 text-sm">
            {kind === "website" && w.menu.map((item) => <span key={item} className="hidden text-[var(--m)] xl:inline">{item}</span>)}
            {kind === "store" && <span className="flex items-center gap-1.5 font-semibold"><FiShoppingBag /> {w.basket} {basket}</span>}
            {has("arabic") && (
              <button type="button" onClick={() => setArabic(!arabic)} className="min-h-10 rounded-lg border-2 border-[var(--c)] px-3 font-semibold">
                {arabic ? "English" : "عربي"}
              </button>
            )}
          </div>
        </div>
        {bodies[kind]}
      </div>

      {has("chat") && (
        <div dir={w.dir} className="absolute bottom-3 right-3 flex flex-col items-end gap-2">
          {chat !== "closed" && (
            <div className="w-60 rounded-2xl bg-[var(--p)] p-3 text-sm shadow-[0_12px_40px_rgba(0,0,0,0.35)]">
              <p className="w-fit rounded-xl bg-[var(--s)] px-3 py-2">{w.chat}</p>
              {chat === "asked" ? (
                <>
                  <p className="ms-auto mt-2 w-fit rounded-xl bg-[var(--c)] px-3 py-2 text-[var(--ct)]">{w.me}</p>
                  <p className="mt-2 w-fit rounded-xl bg-[var(--s)] px-3 py-2">{w.reply}</p>
                </>
              ) : (
                <button type="button" onClick={() => setChat("asked")} className="mt-2 flex min-h-10 w-full items-center justify-between rounded-xl border border-[var(--m)] px-3">{w.type} <FiSend /></button>
              )}
            </div>
          )}
          <button type="button" onClick={() => setChat(chat === "closed" ? "open" : "closed")} aria-label={chat === "closed" ? "Open sample chat" : "Close sample chat"} className="grid size-12 place-items-center rounded-full border-2 border-[var(--p)] bg-[var(--c)] text-xl text-[var(--ct)]">
            {chat === "closed" ? <FiMessageCircle /> : <FiX />}
          </button>
        </div>
      )}
    </div>
  );
}
