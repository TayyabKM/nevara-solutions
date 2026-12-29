import PageHero from "@/components/PageHero";

export default function Hero() {
  return (
    <PageHero
      shape="team"
      field="violet"
      title="Build things with us"
      text="We are always looking for talented, driven people to join our growing software team."
      action={{ label: "See open positions", href: "#positions" }}
    />
  );
}
