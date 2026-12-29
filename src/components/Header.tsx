"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiMenu, FiX } from "react-icons/fi";
import type { navlinks } from "@/constants/navlinks";
import Logo from "./Logo";
import ThemeSwitcher from "./ThemeSwitcher";

export default function Header({ links: pages }: { links: typeof navlinks }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);

  const links = pages
    .filter((link) => link.href !== "/")
    .map((link) => {
      const current = pathname === link.href || pathname.startsWith(`${link.href}/`);
      return (
        <Link
          key={link.href}
          href={link.href}
          aria-current={current ? "page" : undefined}
          className={`rounded-lg px-3 py-2.5 font-medium transition-colors hover:bg-soft max-lg:text-2xl ${current ? "text-brand" : "text-ink"}`}
        >
          {link.name}
        </Link>
      );
    });

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 md:top-4 md:px-5">
      <div className="mx-auto max-w-[1280px] overflow-hidden rounded-2xl bg-paper text-ink shadow-[0_10px_30px_-12px_rgba(10,4,40,0.45)]">
        <div className="flex h-[64px] items-center justify-between gap-2 pl-4 pr-2 max-[400px]:gap-1 max-[400px]:pl-3 max-[400px]:pr-1 sm:pl-5">
          <Link href="/" aria-label="Nevara Solutions home" className="shrink-0">
            <Logo className="max-[400px]:h-auto max-[400px]:w-[92px]" />
          </Link>
          <nav aria-label="Main" className="hidden items-center lg:flex">
            {links}
          </nav>
          <div className="flex items-center gap-1">
            <ThemeSwitcher />
            <Link href="/contact" className="btn btn-main whitespace-nowrap !min-h-12 !px-5 !text-base max-sm:!px-3.5 max-sm:!text-[15px] max-[400px]:!px-2.5 max-[400px]:!text-sm">
              Start a project
            </Link>
            <button
              type="button"
              className="grid size-11 place-items-center text-2xl lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen(!open)}
            >
              {open ? <FiX /> : <FiMenu />}
            </button>
          </div>
        </div>
        {open && (
          <nav id="mobile-menu" aria-label="Main" className="flex flex-col border-t border-line p-3 lg:hidden">
            {links}
          </nav>
        )}
      </div>
    </header>
  );
}
