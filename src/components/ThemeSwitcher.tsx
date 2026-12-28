"use client";

import { FiMoon, FiSun } from "react-icons/fi";

export default function ThemeSwitcher() {
  const toggleTheme = () => {
    const dark = document.documentElement.classList.toggle("dark");
    localStorage.setItem("theme", dark ? "dark" : "light");
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Switch between light and dark"
      className="grid size-11 shrink-0 place-items-center rounded-xl text-xl text-ink transition-colors hover:bg-soft"
    >
      <FiMoon className="dark:hidden" />
      <FiSun className="hidden dark:block" />
    </button>
  );
}
