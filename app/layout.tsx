import type { Metadata } from "next";
import { Radio_Canada, Radio_Canada_Big } from "next/font/google";

import "./globals.css";
import { asset } from "@/lib/asset";
import { ThemeProvider } from "./provider";

const display = Radio_Canada_Big({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-radio-big",
});
const body = Radio_Canada({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-radio",
});

export const metadata: Metadata = {
  title: "Mon's Portfolio",
  description:
    "Web apps built by Mon Macalib-og, a Next.js developer based in the Philippines.",
  icons: { icon: asset("/profilePic.png") },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable}`}
      suppressHydrationWarning
    >
      <body>
        <ThemeProvider attribute="class" forcedTheme="light">
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
