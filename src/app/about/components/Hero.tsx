import PageHero from "@/components/PageHero";

export default function Hero() {
  return (
    <PageHero
      shape="team"
      field="coral"
      title="Your growth partner in the digital age"
      text="We are more than a tech agency. We are your partner for websites, apps, SaaS and marketing, working with clients in the US, UK, Europe and the Gulf."
      second={{ label: "See our services", href: "/services" }}
    />
  );
}
