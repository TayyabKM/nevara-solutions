"use client";

import { usePathname } from "next/navigation";
import { FaWhatsapp } from "react-icons/fa";
import { navlinks } from "@/constants/navlinks";
import Header from "./Header";
import Footer from "./Footer";

export default function LayoutWrapper({ children, showNews }: { children: React.ReactNode; showNews: boolean }) {
  const pathname = usePathname();

  // The Sanity editor uses the full screen, without the site header and footer
  if (pathname.startsWith("/admin")) return <main>{children}</main>;

  const links = showNews ? navlinks : navlinks.filter((link) => link.href !== "/news");

  return (
    <>
      <Header links={links} />
      <main>{children}</main>
      <a
        href="https://wa.me/923498476179?text=Hello%20Nevara%20Solutions!"
        className="whatsapp-float"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
      >
        <FaWhatsapp />
      </a>
      <Footer links={links} />
    </>
  );
}
