import type { Metadata, Viewport } from "next";
import { Anek_Devanagari, Anek_Latin, Courier_Prime, Kalam, Six_Caps } from "next/font/google";
import "./globals.css";

const anek = Anek_Latin({ subsets: ["latin"], axes: ["wdth"], variable: "--f-anek" });
const anekDev = Anek_Devanagari({ subsets: ["devanagari"], variable: "--f-anek-dev" });
const tall = Six_Caps({ subsets: ["latin"], weight: "400", variable: "--f-tall" });
const type = Courier_Prime({ subsets: ["latin"], weight: ["400", "700"], variable: "--f-type" });
// its Hindi letters still load by themselves when a storyboard needs them
const hand = Kalam({ subsets: ["latin"], weight: ["400", "700"], variable: "--f-hand" });

const title = "The Guy on the Left";
const description = "A short film for one viewer. Scroll to play.";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000",
  ),
  title: { default: title, template: `%s | ${title}` },
  description,
  // a letter to one person, so keep it out of Google. Delete this line to let search engines in.
  robots: { index: false, follow: false },
  openGraph: { title, description, type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = { themeColor: "#000000" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${anek.variable} ${anekDev.variable} ${tall.variable} ${type.variable} ${hand.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
