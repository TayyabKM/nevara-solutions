import { FiPlus } from "react-icons/fi";

const faqs = [
  {
    question: "What services does Nevara Solutions offer?",
    answer:
      "We specialize in website development, app development, digital marketing & brand building, and SaaS product development. Whether you need a website, a mobile app, or a cloud-based solution, we provide tailored digital solutions.",
  },
  {
    question: "How do I know which service is right for my business?",
    answer:
      "If you're unsure which solution suits your business best, our experts are here to help. We offer free consultations to understand your goals and recommend the best strategy to drive growth.",
  },
  {
    question: "Do you offer custom solutions for businesses?",
    answer:
      "Absolutely! Every business is unique, so we offer customized development and marketing solutions tailored to your specific needs, industry, and objectives.",
  },
  {
    question: "Where do you provide your services?",
    answer:
      "We work with clients globally, including the US, UK, Europe, and the Middle East. Whether you're based in the Emirates, North America, or anywhere in between, Nevara Solutions delivers custom digital solutions tailored to your region and industry.",
  },
  {
    question: "How much do your services cost, and do you offer installment plans?",
    answer:
      "Our pricing varies based on project scope and complexity. We provide flexible pricing options to fit different budgets as well as interest free installment plans. Contact us for a personalized quote.",
  },
  {
    question: "How long does it take to complete a project?",
    answer:
      "Timelines depend on the service and project size. A website may take a few weeks, while a custom SaaS product or mobile app can take several months. We ensure efficient project management to meet deadlines.",
  },
  {
    question: "Do you provide post-launch support and maintenance?",
    answer:
      "Yes! We offer ongoing support, maintenance, and updates to keep your website, app, or SaaS platform running smoothly and up-to-date.",
  },
  {
    question: "How do I get started with Nevara Solutions?",
    answer:
      "Getting started is easy! Simply contact us through our website, and our team will schedule a consultation to discuss your project needs and develop a roadmap for success.",
  },
];

export default function FAQSection() {
  return (
    <section className="py-20 md:py-28">
      <div className="wrap grid gap-8 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1fr)] lg:gap-16">
        <h2 className="display text-[clamp(36px,5.2vw,74px)]">Questions people ask first</h2>
        <div className="border-t-2 border-ink">
          {faqs.map((faq) => (
            <details key={faq.question} name="faq" className="group border-b border-line">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 text-xl font-semibold transition-colors hover:text-brand [&::-webkit-details-marker]:hidden">
                {faq.question}
                <FiPlus className="shrink-0 text-2xl transition-transform duration-300 group-open:rotate-45" />
              </summary>
              <p className="max-w-[62ch] pb-6 text-lg leading-relaxed text-muted">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
