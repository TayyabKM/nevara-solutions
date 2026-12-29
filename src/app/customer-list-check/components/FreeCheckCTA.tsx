const EMAIL = "tayyabkamboh@nevarasolutions.com";
const MAILTO = `mailto:${EMAIL}?subject=${encodeURIComponent("Free check of 50 records")}`;

export default function FreeCheckCTA() {
  return (
    <>
      <section
        id="free"
        className="bg-gradient-to-r from-blue-600 to-purple-600 px-5 py-12 text-white md:px-24 md:py-16 [&_:focus-visible]:outline-white"
      >
        <div className="mx-auto grid max-w-[1160px] items-center gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
          <div>
            <h2 className="mb-3 text-[26px] font-semibold leading-tight md:text-4xl">
              Send us 50 records. We check them for free.
            </h2>
            <p className="mb-4 max-w-[62ch]">
              You get a short report within 2 working days. We can sign a confidentiality agreement first.
            </p>
            <a
              href={MAILTO}
              className="inline-flex min-h-12 items-center rounded-lg bg-white px-6 font-semibold text-slate-800 transition-opacity hover:opacity-90"
            >
              Ask for a free check
            </a>
          </div>
          <ul className="text-lg [overflow-wrap:anywhere]">
            <li className="py-2">
              <strong>Tayyab Kamboh</strong>, Nevara Solutions
            </li>
            <li>
              <a href={MAILTO} className="inline-block py-2 underline underline-offset-4">
                {EMAIL}
              </a>
            </li>
            <li>
              <a
                href="https://wa.me/923498476179"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block py-2 underline underline-offset-4"
              >
                WhatsApp: +92 349 8476179
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="px-5 py-6 md:px-24">
        <p className="mx-auto max-w-[1160px] text-[15px] text-slate-600 dark:text-slate-400">
          Checks follow the public UAE e-invoice rules, PINT AE version 1.0.4. Companies with revenue under AED
          50 million must appoint an approved provider by 31 March 2027 and start on 1 July 2027.
        </p>
      </div>
    </>
  );
}
