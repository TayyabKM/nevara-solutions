"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import sampleCustomers from "../data/sampleCustomers.json";
import type { Customer, Problem, Step, TileStatus } from "../lib/types";
import CustomerDetail from "./CustomerDetail";
import CustomerGrid from "./CustomerGrid";
import ProblemFilters from "./ProblemFilters";

const customers = sampleCustomers as Customer[];

const STEPS = ["As received", "We correct", "Customers reply"];
const REPLY_DELAY_MS = 1900;
const TILE_STAGGER_MS = 22;
const STAGGER_TOTAL_MS = 1700;
const DAY_MS = 86_400_000;
const UAE_OFFSET_MS = 4 * 3_600_000;

function getStatus(customer: Customer, step: Step): TileStatus {
  if (step === 2) return customer.outcome;
  return customer.problems.length > 0 ? "missing" : "ready";
}

function countStatuses(step: Step) {
  const counts: Record<TileStatus, number> = { missing: 0, ready: 0, noReply: 0, merged: 0 };
  customers.forEach((customer) => counts[getStatus(customer, step)]++);
  return counts;
}

/** Whole calendar days in the UAE until 31 March 2027. Negative once the date has passed. */
function daysUntilDeadline() {
  const today = Math.floor((Date.now() + UAE_OFFSET_MS) / DAY_MS);
  return Date.UTC(2027, 2, 31) / DAY_MS - today;
}

function deadlineText(days: number | null) {
  if (days === null || days < 0) return null;
  if (days === 0) return "Today is the last day to appoint a provider.";
  return `${days} ${days === 1 ? "day" : "days"} left to appoint a provider.`;
}

const firstCustomer =
  customers.find((c) => c.problems.length === 2 && c.smallErrorCorrected && !c.repeatOf) ??
  customers[0];

export default function ListCheckDemo() {
  const [step, setStep] = useState<Step>(0);
  const [selectedId, setSelectedId] = useState(firstCustomer.id);
  const [activeFilter, setActiveFilter] = useState<Problem | null>(null);
  const [staggered, setStaggered] = useState(false);
  const [daysLeft, setDaysLeft] = useState<number | null>(null);
  const timers = useRef<number[]>([]);

  const clearTimers = () => {
    timers.current.forEach((timer) => window.clearTimeout(timer));
    timers.current = [];
  };

  useEffect(() => {
    setDaysLeft(daysUntilDeadline());
    return clearTimers;
  }, []);

  const goToStep = (next: Step) => {
    clearTimers();
    setStaggered(false);
    setStep(next);
  };

  const runDemo = () => {
    setActiveFilter(null);
    if (step === 2) {
      goToStep(0);
      return;
    }
    goToStep(1);
    timers.current.push(
      window.setTimeout(() => {
        setStaggered(true);
        setStep(2);
      }, REPLY_DELAY_MS),
      window.setTimeout(() => setStaggered(false), REPLY_DELAY_MS + STAGGER_TOTAL_MS)
    );
  };

  const toggleFilter = (problem: Problem) => {
    if (activeFilter === problem) {
      setActiveFilter(null);
      return;
    }
    setActiveFilter(problem);
    const firstMatch = customers.find((c) => c.problems.includes(problem));
    if (firstMatch) setSelectedId(firstMatch.id);
  };

  const counts = countStatuses(step);
  const selected = customers.find((c) => c.id === selectedId) ?? firstCustomer;
  const correctedCount = customers.filter((c) => c.smallErrorCorrected).length;
  const stepNotes = [
    `${counts.ready} customers are ready. The other ${counts.missing} have something to fix or confirm first.`,
    `We corrected small errors for ${correctedCount} customers, such as spaces in a tax number or a blank emirate. Missing details still have to come from the customer.`,
    `Example outcome: ${counts.merged} repeats merged after you confirm them, and a few customers still to answer. Real reply rates vary.`,
  ];
  const counters = [
    { label: "ready", value: counts.ready, color: "text-green-700 dark:text-green-400" },
    { label: "missing details", value: counts.missing, color: "text-red-600 dark:text-red-400" },
    { label: "no reply yet", value: counts.noReply, color: "text-amber-700 dark:text-amber-400" },
  ];

  return (
    <>
      <section className="bg-blue-50 px-5 pb-12 pt-32 dark:bg-slate-900 md:px-24 md:pb-16 md:pt-36">
        <div className="mx-auto grid max-w-[1160px] items-center gap-8 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <h1 className="mb-5 text-[34px] font-bold leading-[1.06] tracking-tight md:text-5xl xl:text-[56px]">
              Watch a messy customer list become ready for{" "}
              <span className="whitespace-nowrap">e-invoicing</span>
            </h1>
            <p className="mb-4 max-w-[62ch]">
              Each tile is one customer. Red means a detail is missing or needs checking before e-invoicing.
            </p>
            <button
              type="button"
              onClick={runDemo}
              className="mb-4 inline-flex min-h-12 items-center rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 px-6 font-semibold text-white shadow-lg transition-opacity hover:opacity-90"
            >
              {step === 2 ? "Start again" : "Clean this list"}
            </button>
            <p className="text-[15px] text-slate-600 dark:text-slate-400">
              All 50 companies are made up. {deadlineText(daysLeft)}
            </p>
          </div>

          <div>
            <div role="group" aria-label="Steps" className="mb-5 grid grid-cols-3 gap-2">
              {STEPS.map((label, index) => (
                <button
                  key={label}
                  type="button"
                  aria-current={step === index ? "step" : undefined}
                  onClick={() => goToStep(index as Step)}
                  className={cn(
                    "min-h-12 border-t-4 py-2 text-left leading-tight",
                    step === index
                      ? "border-purple-600 font-semibold dark:border-purple-400"
                      : "border-slate-300 text-slate-600 dark:border-slate-700 dark:text-slate-400"
                  )}
                >
                  {label}
                </button>
              ))}
            </div>

            <CustomerGrid
              tiles={customers.map((customer) => ({
                id: customer.id,
                name: customer.name,
                status: getStatus(customer, step),
                faded: activeFilter !== null && !customer.problems.includes(activeFilter),
              }))}
              selectedId={selectedId}
              staggerMs={staggered ? TILE_STAGGER_MS : 0}
              onSelect={setSelectedId}
            />

            <div aria-live="polite" aria-atomic="true">
              <div className="mb-2 mt-5 flex flex-wrap gap-x-8 gap-y-3">
                {counters.map(({ label, value, color }) => (
                  <p key={label}>
                    <span className={cn("block text-[42px] font-bold leading-none", color)}>{value}</span>{" "}
                    {label}
                  </p>
                ))}
              </div>
              <p className="min-h-[4.9em] max-w-[62ch] text-[15px] text-slate-600 dark:text-slate-400 sm:min-h-[3.3em]">
                {stepNotes[step]}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-12 md:px-24 md:py-16">
        <div className="mx-auto max-w-[1160px]">
          <h2 className="mb-3 text-[26px] font-semibold leading-tight md:text-4xl">
            Open any customer to see what changes
          </h2>
          <p className="max-w-[62ch]">
            Choose a problem to light up the customers who have it, or press a tile above.
          </p>
          <div className="mt-6 grid items-start gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14">
            <ProblemFilters customers={customers} active={activeFilter} onToggle={toggleFilter} />
            <CustomerDetail customer={selected} step={step} />
          </div>
        </div>
      </section>
    </>
  );
}
