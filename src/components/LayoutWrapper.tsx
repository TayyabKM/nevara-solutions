"use client";

import { usePathname } from "next/navigation";
import { FaWhatsapp } from "react-icons/fa";
import Header from "./Header";
import Footer from "./Footer";

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  // The Sanity editor uses the full screen, without the site header and footer
  if (pathname.startsWith("/admin")) return <main>{children}</main>;

  return (
    <>
      <Header />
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
      <Footer />
    </>
  );
}
