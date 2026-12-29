import PageHero from "@/components/PageHero";

export default function Hero() {
  return (
    <PageHero
      shape="group"
      field="violet"
      title="Nevara is now part of the MMT Group"
      text="MMT Consulting is our parent company. Together we cover data and strategy through MMT Consulting, and websites, apps and platforms through Nevara Solutions."
      action={{ label: "Start a conversation", href: "/contact" }}
      second={{ label: "Visit MMT Consulting", href: "https://mmt-consulting.com" }}
    />
  );
}
