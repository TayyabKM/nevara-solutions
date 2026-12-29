import PageHero from "@/components/PageHero";

export default function Hero() {
  return (
    <PageHero
      shape="phone"
      field="coral"
      title="Apps people love to open"
      text="We design and build mobile apps for iPhone and Android that are simple to use and ready to grow, from a first version to a full company app."
      second={{ label: "Build a preview", href: "/#build" }}
    />
  );
}
