import PageHero from "@/components/PageHero";

export default function Hero() {
  return (
    <PageHero
      shape="browser"
      field="blue"
      title="Websites that win you customers"
      text="We create fast, easy to use websites that look great and turn visitors into customers, for startups, online stores and large companies worldwide."
      second={{ label: "Build a preview", href: "/#build" }}
    />
  );
}
