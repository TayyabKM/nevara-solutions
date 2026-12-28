const items = [
  {
    title: "The cleaned list",
    text: "One file for each client, ready to upload, with every change marked.",
  },
  {
    title: "The no reply list",
    text: "Customers who still need to answer, and exactly what is missing.",
  },
  {
    title: "A one page summary",
    text: "A short result for each client that you can forward.",
  },
];

export default function WhatYouReceive() {
  return (
    <section className="px-5 py-12 md:px-24 md:py-16">
      <div className="mx-auto max-w-[1160px]">
        <h2 className="mb-3 text-[26px] font-semibold leading-tight md:text-4xl">
          What your firm receives in 7 working days
        </h2>
        <div className="mb-8 mt-6 grid gap-6 md:grid-cols-3 lg:gap-11">
          {items.map((item) => (
            <div key={item.title} className="border-t-4 border-blue-600 pt-3.5 dark:border-blue-400">
              <h3 className="mb-1.5 text-[21px] font-semibold leading-snug">{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
        <p className="max-w-[66ch] text-[15px] text-slate-600 dark:text-slate-400">
          We check the customer list only. We do not give tax advice, and we do not act as your e-invoicing
          provider. We contact your clients&apos; customers only after you approve it, and we cannot promise
          that everyone will reply.
        </p>
      </div>
    </section>
  );
}
