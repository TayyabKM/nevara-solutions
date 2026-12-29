import "../styles/globals.css";
import FirebaseAnalytics from "../components/FirebaseAnalytic";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Familjen_Grotesk, Figtree } from "next/font/google";
import LayoutWrapper from "@/components/LayoutWrapper";
import { hasNews } from "@/lib/hasNews";

// Check for new content every hour, so the News link appears after the first post
export const revalidate = 3600;

export const metadata = {
  title: "Nevara - Homepage",
  description: "Welcome to Nevara Solutions - Your go-to web solutions partner.",
};

const display = Familjen_Grotesk({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-display" });
const body = Figtree({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-body" });

// Sets light or dark before the page is drawn, so it does not flash
const themeScript = `try{var t=localStorage.getItem("theme");document.documentElement.classList.toggle("dark",t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches)}catch(e){}`;

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const showNews = await hasNews();

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body suppressHydrationWarning={true} className={`${display.variable} ${body.variable} font-sans`}>
        <FirebaseAnalytics />
        <Analytics />
        <SpeedInsights />

        {/* Wrapper handles admin logic */}
        <LayoutWrapper showNews={showNews}>
          {children}
        </LayoutWrapper>

      </body>
    </html>
  );
}
