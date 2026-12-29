// Carries what a visitor chose or typed on one page into the contact form.
// It stays in the visitor's browser tab and is never placed in the web address.
export interface Brief {
  service: string;
  message: string;
}

const KEY = "nevara-brief";

export function saveBrief(brief: Brief) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(brief));
  } catch {
    // Private browsing can block storage. The form then simply starts empty.
  }
}

export function readBrief(): Brief | null {
  try {
    const saved = sessionStorage.getItem(KEY);
    return saved ? (JSON.parse(saved) as Brief) : null;
  } catch {
    return null;
  }
}
