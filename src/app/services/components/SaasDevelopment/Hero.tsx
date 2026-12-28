import PageHero from "@/components/PageHero";

export default function Hero() {
  return (
    <PageHero
      shape="dashboard"
      field="night"
      title="Launch your own software product"
      text="We take your SaaS idea from first version to full launch, with secure cloud software, clear dashboards and room to grow."
      second={{ label: "Build a preview", href: "/#build" }}
    />
  );
}
