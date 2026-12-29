import PageHero from "@/components/PageHero";

export default function Hero() {
  return (
    <PageHero
      shape="browser"
      field="blue"
      title="Your vision, our technology"
      text="Whether you need a website, a mobile app, a SaaS product or a stronger brand, one team plans it, builds it and helps you grow it."
      second={{ label: "Try the builder", href: "/#build" }}
    />
  );
}
