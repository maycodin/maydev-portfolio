import type { Metadata } from "next";
import { Familjen_Grotesk, Figtree } from "next/font/google";
import { draft, person } from "@/content/site";
import "./globals.css";

const display = Familjen_Grotesk({ subsets: ["latin"], variable: "--display" });
const text = Figtree({ subsets: ["latin"], variable: "--text" });

export const metadata: Metadata = {
  title: { default: `${person.name}, health technology`, template: `%s | ${person.name}` },
  description: `${person.headline} ${person.intro}`,
  robots: { index: !draft, follow: !draft },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
