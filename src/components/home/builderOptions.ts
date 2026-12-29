export type Kind = "website" | "store" | "app" | "saas";
export type Extra = "booking" | "payments" | "chat" | "arabic" | "dark";

export const KINDS: { id: Kind; label: string; service: string; noun: string; time: string }[] = [
  { id: "website", label: "Website", service: "web-development", noun: "a website", time: "A website may take a few weeks." },
  { id: "store", label: "Online store", service: "web-development", noun: "an online store", time: "Timing depends on how many products and features you need." },
  { id: "app", label: "Mobile app", service: "app-development", noun: "a mobile app", time: "A mobile app can take several months." },
  { id: "saas", label: "SaaS product", service: "saas-product", noun: "a SaaS product", time: "A SaaS product can take several months." },
];

export const EXTRAS: { id: Extra; label: string; brief: string }[] = [
  { id: "booking", label: "Bookings", brief: "online bookings" },
  { id: "payments", label: "Card payments", brief: "card payments" },
  { id: "chat", label: "Live chat", brief: "live chat" },
  { id: "arabic", label: "English and Arabic", brief: "English and Arabic" },
  { id: "dark", label: "Dark look", brief: "a dark look" },
];

export const COLOURS = [
  { name: "violet", value: "#5a1fe0", text: "#ffffff" },
  { name: "blue", value: "#0c62cc", text: "#ffffff" },
  { name: "green", value: "#0b7a4b", text: "#ffffff" },
  { name: "coral", value: "#ff6440", text: "#16102b" },
  { name: "yellow", value: "#ffc727", text: "#16102b" },
  { name: "pink", value: "#c81e6e", text: "#ffffff" },
];

export function listWords(words: string[]) {
  if (words.length < 2) return words.join("");
  return `${words.slice(0, -1).join(", ")} and ${words[words.length - 1]}`;
}
