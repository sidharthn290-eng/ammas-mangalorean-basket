import type { Metadata } from "next";
import { DM_Sans, Libre_Baskerville } from "next/font/google";
import { StoreProvider } from "@/lib/store";
import "./globals.css";

const bodyFont = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
});

const displayFont = Libre_Baskerville({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Mangalorean Cuisine | Mumbai Fresh Produce",
  description:
    "Mumbai-only fruits and vegetables storefront with fixed quantity booking and dispatch slots.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${bodyFont.variable} ${displayFont.variable} antialiased`}>
      <body>
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}