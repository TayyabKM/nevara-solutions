export type TaxNumberResult = {
  status: "empty" | "problem" | "valid";
  message: string;
};

/** Checks the format of a UAE tax number (TRN). It does not check whether the number is registered. */
export function checkTaxNumber(value: string): TaxNumberResult {
  const typed = value.trim();
  const cleaned = typed.replace(/[^0-9a-z]/gi, "");

  if (!typed) {
    return {
      status: "empty",
      message: "This checks the format only, not whether the number is registered. We look up the registered name by hand.",
    };
  }
  if (/[a-z]/i.test(cleaned)) {
    return { status: "problem", message: "Problem: a tax number has digits only." };
  }
  if (cleaned.length !== 15) {
    const unit = cleaned.length === 1 ? "digit" : "digits";
    return {
      status: "problem",
      message: `Problem: this has ${cleaned.length} ${unit}. A tax number has 15.`,
    };
  }
  if (!cleaned.startsWith("1")) {
    return { status: "problem", message: "Problem: a tax number starts with 1." };
  }
  if (!cleaned.endsWith("03")) {
    return {
      status: "problem",
      message: "Problem: a VAT tax number ends with 03. This may be a corporate tax number.",
    };
  }

  const result =
    cleaned === typed
      ? "The format is right."
      : `Format is right after removing spaces or symbols: ${cleaned}.`;
  return { status: "valid", message: `${result} Next, we confirm the registered name.` };
}
