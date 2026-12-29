import Image from "next/image";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

const offerings = [
  { title: "Websites and online stores", text: "Fast, good looking sites built with React and Next.js, ready for Google from the first day.", link: "/services/web-development", icon: "/icons/web-dev.svg", field: "field-blue" },
  { title: "Mobile apps", text: "One app for iPhone and Android, built with Flutter or React Native, made to grow with your users.", link: "/services/app-development", icon: "/icons/app-dev.svg", field: "field-coral" },
  { title: "SaaS products", text: "Secure cloud software with dashboards and connections to other tools, from first version to launch.", link: "/services/saas-product-development", icon: "/icons/product-dev.svg", field: "field-night" },
  { title: "Marketing and branding", text: "Search, paid ads and social media planned for your market, so more of the right people contact you.", link: "/services/digital-marketing", icon: "/icons/digital-marketing.svg", field: "field-sun" },
];

export default function NevaraAdvantage() {
  return (
    <section className="py-20 md:py-28">
      <div className="wrap">
        <h2 className="display text-[clamp(36px,5.2vw,74px)]">Pick where you want to start</h2>
        <p className="mt-4 text-lg text-muted">Interest free installment plans are available on selected projects.</p>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {offerings.map((offering) => {
            const darkText = offering.field === "field-coral" || offering.field === "field-sun";
            return (
              <Link key={offering.link} href={offering.link} className={`${offering.field} group relative flex min-h-[320px] flex-col justify-end overflow-hidden rounded-3xl p-7 md:min-h-[380px] md:p-10`}>
                <Image src={offering.icon} alt="" width={220} height={220} className={`absolute right-7 top-7 size-28 origin-top-right transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-125 md:size-36 ${darkText ? "brightness-0" : "brightness-0 invert"}`} />
                <h3 className="display text-[clamp(30px,3.4vw,48px)]">{offering.title}</h3>
                <p className="mt-3 max-w-[44ch] text-lg">{offering.text}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-lg font-semibold">
                  See how it works <FiArrowRight className="transition-transform group-hover:translate-x-2" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
