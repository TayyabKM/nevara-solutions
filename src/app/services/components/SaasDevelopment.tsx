import SaasSchema from "./SaasDevelopment/SaasSchema";
import Hero from "./SaasDevelopment/Hero";
import Features from "./SaasDevelopment/Features";
import Process from "./SaasDevelopment/Process";
import SuccessMetrics from "./SaasDevelopment/SuccessMetrics";
import TestimonialCTA from "./SaasDevelopment/TestimonialCTA";

export default function SaasDevelopment() {
  return (
    <div className="pb-10">
      <SaasSchema />
      <Hero />
      <Features />
      <Process />
      <SuccessMetrics />
      <TestimonialCTA />
    </div>
  );
}
