"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { PROBLEM_LABELS, type Customer, type CustomerField, type Problem, type Step } from "../lib/types";

const FIELDS: { key: CustomerField; label: string; ask: string }[] = [
  { key: "trn", label: "Tax number (TRN)", ask: "your 15 digit tax number" },
  { key: "licenceNumber", label: "Licence number", ask: "your trade licence number" },
  { key: "licenceAuthority", label: "Licence authority", ask: "the authority that issued your licence" },
  { key: "address", label: "Address", ask: "your street or building address" },
  { key: "city", label: "City", ask: "your city" },
  { key: "emirate", label: "Emirate", ask: "your emirate" },
];

const PROBLEM_FIELD: Record<Problem, CustomerField> = {
  trnMissing: "trn",
  trnWrongFormat: "trn",
  licenceNumberMissing: "licenceNumber",
  licenceAuthorityMissing: "licenceAuthority",
  addressMissing: "address",
  cityMissing: "city",
};

function Tag({ tone, children }: { tone: "bad" | "good"; children: ReactNode }) {
  return (
    <span
      className={cn(
        "rounded px-1.5 py-px [box-decoration-break:clone]",
        tone === "bad"
          ? "bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-300"
          : "bg-green-50 text-green-800 dark:bg-green-950 dark:text-green-300"
      )}
    >
      {children}
    </span>
  );
}

function getSummary({ problems, repeatOf }: Customer) {
  if (repeatOf !== null) {
    return `This looks like a repeat of row ${repeatOf}. You confirm before we merge.`;
  }
  if (problems.length === 0) return "Complete and in the right format";

  const missing = problems
    .filter((problem) => problem !== "trnWrongFormat")
    .map((problem) => PROBLEM_LABELS[problem].toLowerCase().replace(" missing", ""));
  return [
    problems.includes("trnWrongFormat") && PROBLEM_LABELS.trnWrongFormat,
    missing.length > 0 && `Missing: ${missing.join(", ")}`,
  ]
    .filter(Boolean)
    .join(". ");
}

export default function CustomerDetail({ customer, step }: { customer: Customer; step: Step }) {
  const { name, received, corrected, problems, repeatOf, outcome, replies } = customer;
  const fieldsToAsk = problems.map((problem) => PROBLEM_FIELD[problem]);

  const afterCheck = (field: CustomerField) => {
    if (fieldsToAsk.includes(field)) {
      if (step === 2 && outcome === "ready") return <Tag tone="good">{replies[field]}</Tag>;
      if (step === 2 && outcome === "noReply") return <Tag tone="bad">No reply yet</Tag>;
      return <Tag tone="bad">Ask customer</Tag>;
    }
    if (corrected[field] !== received[field]) return <Tag tone="good">{corrected[field]}</Tag>;
    return corrected[field] || <Tag tone="bad">Blank</Tag>;
  };

  const inYourList = (field: CustomerField) => {
    if (!received[field]) return <Tag tone="bad">Blank</Tag>;
    return fieldsToAsk.includes(field) ? <Tag tone="bad">{received[field]}</Tag> : received[field];
  };

  const rowStyle = "grid grid-cols-2 gap-x-2.5 gap-y-1 py-2 sm:grid-cols-[134px_minmax(0,1fr)_minmax(0,1fr)]";

  return (
    <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-950 sm:p-7">
      <div aria-live="polite">
        <h3 className="text-[23px] font-semibold leading-tight">{name}</h3>
        <p className="mb-3 mt-1 text-[15px] text-slate-600 dark:text-slate-400">{getSummary(customer)}</p>
      </div>

      <div role="table" aria-label={`Details for ${name}`} className="text-[15.5px] [overflow-wrap:anywhere]">
        <div role="row" className={cn(rowStyle, "text-sm text-slate-600 dark:text-slate-400")}>
          <span role="columnheader" className="max-sm:sr-only">
            <span className="sr-only">Detail</span>
          </span>
          <span role="columnheader">In your list</span>
          <span role="columnheader">After our check</span>
        </div>
        {FIELDS.map(({ key, label }) => (
          <div key={key} role="row" className={cn(rowStyle, "border-t border-slate-200 dark:border-slate-700")}>
            <span
              role="rowheader"
              className="max-sm:col-span-2 max-sm:text-sm max-sm:text-slate-600 max-sm:dark:text-slate-400"
            >
              {label}
            </span>
            <span role="cell">{inYourList(key)}</span>
            <span role="cell">{afterCheck(key)}</span>
          </div>
        ))}
      </div>

      {fieldsToAsk.length > 0 && repeatOf === null && (
        <div className="mt-5 rounded-2xl rounded-bl-[3px] bg-blue-50 px-[18px] py-4 dark:bg-slate-800">
          <p className="font-bold">What this customer receives</p>
          <p>
            Hello, we are updating our records for UAE e-invoicing. Please send us{" "}
            {fieldsToAsk.map((field) => FIELDS.find(({ key }) => key === field)?.ask).join(", and ")}. It takes
            about a minute.
          </p>
        </div>
      )}
    </div>
  );
}
