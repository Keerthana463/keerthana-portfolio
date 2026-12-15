import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import "./portfolio.css";
import { PROFILE } from "@/data/content";

const title = `${PROFILE.name} — Software & AI Engineer`;
const description =
  "Third-year CS student specialising in AI, ML and software development. Python and Java applications, REST APIs and LLM-powered systems. Open to internships.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "AI Engineer", "Software Engineer", "Python", "Java", "Django",
    "LLM", "Machine Learning", "Keerthana HM",
  ],
  authors: [{ name: PROFILE.name }],
  openGraph: {
    title,
    description,
    type: "website",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#050816",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
