export const metadata = {
  metadataBase: new URL("https://www.nevarasolutions.com"),
  title: "Customer list check for UAE e-invoicing | Nevara Solutions",
  description:
    "See how Nevara Solutions gets a customer list ready for UAE e-invoicing. Interactive sample with 50 made-up companies, and a free check of 50 records.",
  alternates: {
    canonical: "/customer-list-check",
  },
  robots: {
    index: false,
    follow: false,
  },
};

import ListCheckDemo from "./components/ListCheckDemo";
import TaxNumberTest from "./components/TaxNumberTest";
import WhatYouReceive from "./components/WhatYouReceive";
import FreeCheckCTA from "./components/FreeCheckCTA";

// On small screens there is no free space beside the content, so on this page only
// the shared WhatsApp button sits in its own row below the content instead of floating over it.
const whatsAppButtonBelowContent =
  "max-md:[main:has(&)~.whatsapp-float]:static max-md:[main:has(&)~.whatsapp-float]:my-4 max-md:[main:has(&)~.whatsapp-float]:ml-auto max-md:[main:has(&)~.whatsapp-float]:mr-5";

const focusStyle =
  "[&_:focus-visible]:outline [&_:focus-visible]:outline-[3px] [&_:focus-visible]:outline-offset-[3px] [&_:focus-visible]:outline-purple-500";

export default function CustomerListCheckPage() {
  return (
    <div
      className={`text-[17px] leading-relaxed text-slate-800 dark:text-slate-100 ${focusStyle} ${whatsAppButtonBelowContent}`}
    >
      <ListCheckDemo />
      <TaxNumberTest />
      <WhatYouReceive />
      <FreeCheckCTA />
    </div>
  );
}
