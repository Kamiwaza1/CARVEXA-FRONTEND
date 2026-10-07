import type { Metadata, Viewport } from "next";
import { Anton, Geist } from "next/font/google";
import { AppShell } from "@/components/estimator/AppShell/AppShell";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-body",
});

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: "Carvexa – Used car price check",
  description: "Estimate what a used car is worth, or check whether a listing is fairly priced.",
};

export const viewport: Viewport = {
  themeColor: "#e7e5d6",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geist.variable} ${anton.variable}`}>
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
