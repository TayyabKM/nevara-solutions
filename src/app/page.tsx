export const metadata = {
  metadataBase: new URL("https://www.nevarasolutions.com"),
  title: "Nevara Solutions | Custom Web, App & AI Development Company",
  description:
    "We help startups and enterprises scale globally with powerful custom software, mobile apps, SaaS platforms, and AI solutions tailored for clients across the US, UK, Europe, and the Emirates.",
  alternates: {
    canonical: "/",
  },
};

import HomepageSchema from "@/components/HomepageSchema";
import Story from "@/components/home/Story";
import Builder from "@/components/home/Builder";
import Process from "@/components/home/Process";
import FAQSection from "@/app/services/components/FAQ";
import { Logos, Reviews, Trust } from "@/components/home/Proof";

export default function HomePage() {
  return (
    <>
      <HomepageSchema />
      <Story />
      <Logos />
      <Builder />
      <Process />
      <Reviews />
      <Trust />
      <FAQSection />
    </>
  );
}
