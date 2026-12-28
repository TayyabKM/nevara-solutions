"use client";
import dynamic from "next/dynamic";

// Lazy load sections for better performance
const ServicesHero = dynamic(() => import("./components/ServicesHero"));
const NevaraAdvantage = dynamic(() => import("./components/NevaraAdvantge"));
const NevaraGrowthEngine = dynamic (() => import("./components/NevaraGrowthEngine"));
const FAQSection = dynamic(() => import("./components/FAQ"));

export default function Services() {
  return (
    <div className="min-h-screen">
      <ServicesHero />
      <NevaraAdvantage />
      <NevaraGrowthEngine />
      <FAQSection />
    </div>
  );
}
