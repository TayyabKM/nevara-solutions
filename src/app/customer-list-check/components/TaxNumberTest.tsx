"use client";

import { useState } from "react";
import { checkTaxNumber } from "../lib/checkTaxNumber";

const EXAMPLES = [
  { label: "Too short", value: "10039099603080" },
  { label: "With symbols", value: "100-3909 9603-0803" },
  { label: "Wrong ending", value: "100390996030801" },
];

export default function TaxNumberTest() {
  // The number stays in this component. It is never sent, saved or logged.
  const [value, setValue] = useState("");

  return (
    <section className="bg-slate-800 px-5 py-12 text-slate-100 dark:bg-slate-900 md:px-24 md:py-16">
      <div className="mx-auto grid max-w-[1160px] items-center gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14">
        <div>
          <h2 className="mb-3 text-[26px] font-semibold leading-tight md:text-4xl">Test a tax number</h2>
          <p className="mb-3 text-slate-300">
            Paste one from your own list. The check runs on this page, and the number is not sent or saved.
          </p>
          <p className="text-slate-300">
            It checks the format only, not whether the number is registered.
          </p>
        </div>

        <div className="min-w-0">
          <label htmlFor="trn">UAE tax number (TRN)</label>
          <input
            id="trn"
            type="text"
            inputMode="numeric"
            autoComplete="off"
            placeholder="15 digits"
            aria-describedby="trn-result"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            className="mt-1 h-16 w-full rounded-xl border-2 border-slate-500 bg-slate-700 px-[18px] text-[19px] tracking-wider text-white placeholder:text-slate-400 md:text-[27px]"
          />
          <p id="trn-result" aria-live="polite" className="mt-3.5 min-h-[4.5em] text-xl font-medium sm:min-h-[3em]">
            {checkTaxNumber(value).message}
          </p>
          <div role="group" aria-label="Example tax numbers" className="mt-3 flex flex-wrap gap-2">
            {EXAMPLES.map((example) => (
              <button
                key={example.label}
                type="button"
                onClick={() => setValue(example.value)}
                className="min-h-11 rounded-lg border border-slate-500 px-3.5 transition-colors hover:bg-slate-700"
              >
                {example.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
