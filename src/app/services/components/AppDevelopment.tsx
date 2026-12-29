import AppSchema from "./AppDevelopment/AppSchema";
import Hero from "./AppDevelopment/Hero";
import Features from "./AppDevelopment/Features";
import Process from "./AppDevelopment/Process";
import TestimonialCTA from "./AppDevelopment/TestimonialCTA";

export default function AppDevelopment() {
  return (
    <div className="pb-10">
      <AppSchema />
      <Hero />
      <Features />
      <Process />
      <TestimonialCTA />
    </div>
  );
}
