import type { Metadata, Viewport } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import { Providers } from "@/components/shell/shell";
import "./globals.css";

const dm = DM_Sans({ subsets: ["latin", "latin-ext"], variable: "--font-dm", display: "swap" });
const fraunces = Fraunces({ subsets: ["latin"], weight: ["700"], variable: "--font-fraunces", display: "swap" });

export const metadata: Metadata = {
  title: "BnS: buy direct from checked Indian factories",
  description: "Food, packaging and machined parts straight from GST checked makers. No traders, no commission.",
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${dm.variable} ${fraunces.variable}`}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
