import WebSchema from "./WebDevelopment/WebSchema";
import Hero from "./WebDevelopment/Hero";
import Features from "./WebDevelopment/Features";
import Process from "./WebDevelopment/Process";
import TestimonialCTA from "./WebDevelopment/TestimonialCTA";

export default function WebDevelopment() {
  return (
    <div className="pb-10">
      <WebSchema/>
      <Hero />
      <Features />
      <Process />
      <TestimonialCTA />
    </div>
  );
}
