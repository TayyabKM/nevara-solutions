"use client";

import { cn } from "@/lib/utils";
import { PROBLEM_LABELS, type Customer, type Problem } from "../lib/types";

type ProblemFiltersProps = {
  customers: Customer[];
  active: Problem | null;
  onToggle: (problem: Problem) => void;
};

export default function ProblemFilters({ customers, active, onToggle }: ProblemFiltersProps) {
  const problems = (Object.keys(PROBLEM_LABELS) as Problem[])
    .map((problem) => ({
      problem,
      count: customers.filter((c) => c.problems.includes(problem)).length,
    }))
    .sort((a, b) => b.count - a.count);
  const highest = problems[0].count;

  return (
    <div>
      <div role="group" aria-label="Filter customers by problem">
        {problems.map(({ problem, count }) => {
          const pressed = problem === active;
          return (
            <button
              key={problem}
              type="button"
              aria-pressed={pressed}
              onClick={() => onToggle(problem)}
              className={cn("block min-h-11 w-full py-2 text-left", pressed && "font-semibold")}
            >
              <span className="mb-1.5 flex justify-between gap-3">
                <span>{PROBLEM_LABELS[problem]}</span>{" "}
                <span className="font-bold">{count}</span>
              </span>
              <span className="block h-3 overflow-hidden rounded-md bg-slate-200 dark:bg-slate-700">
                <span
                  className={cn(
                    "block h-full rounded-md",
                    pressed ? "bg-purple-600 dark:bg-purple-400" : "bg-blue-600 dark:bg-blue-400"
                  )}
                  style={{ width: `${(count / highest) * 100}%` }}
                />
              </span>
            </button>
          );
        })}
      </div>
      <p className="mt-2 text-[15px] text-slate-600 dark:text-slate-400">
        One customer can be missing more than one detail.
      </p>
      <p className="mt-2 text-[15px] text-slate-600 dark:text-slate-400">
        Licence details are needed on some invoices only, such as those outside VAT. We collect them so your list is ready for both.
      </p>
    </div>
  );
}
