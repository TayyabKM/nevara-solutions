export type CustomerField =
  | "trn"
  | "licenceNumber"
  | "licenceAuthority"
  | "address"
  | "city"
  | "emirate";

export type Problem =
  | "trnMissing"
  | "trnWrongFormat"
  | "licenceNumberMissing"
  | "licenceAuthorityMissing"
  | "addressMissing"
  | "cityMissing";

export type Outcome = "ready" | "noReply" | "merged";

export type Customer = {
  id: number;
  name: string;
  /** The values as the client sent them */
  received: Record<CustomerField, string>;
  /** The values after our small corrections */
  corrected: Record<CustomerField, string>;
  /** What is still missing or wrong */
  problems: Problem[];
  smallErrorCorrected: boolean;
  /** The id of the customer this one repeats */
  repeatOf: number | null;
  /** Used in the "Customers reply" step */
  outcome: Outcome;
  replies: Partial<Record<CustomerField, string>>;
};

/** 0 = As received, 1 = We correct, 2 = Customers reply */
export type Step = 0 | 1 | 2;

export type TileStatus = "missing" | Outcome;

export const PROBLEM_LABELS: Record<Problem, string> = {
  trnMissing: "Tax number missing",
  trnWrongFormat: "Tax number in the wrong format",
  licenceNumberMissing: "Trade licence number missing",
  licenceAuthorityMissing: "Licence authority missing",
  addressMissing: "Address missing",
  cityMissing: "City missing",
};
