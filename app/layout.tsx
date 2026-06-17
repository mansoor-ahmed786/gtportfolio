import type { Metadata } from "next";
import { Geist_Mono, Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://graphicstycoon.com"),
  title: "Graphics Tycoon | Visual Excellence by Zeeshan",
  description:
    "Graphics Tycoon is a premium design studio led by Zeeshan, a graphic design expert with 15+ years crafting iconic brand, print, packaging, digital, and motion systems.",
  openGraph: {
    title: "Graphics Tycoon | Visual Excellence by Zeeshan",
    description:
      "A premium design studio portfolio with brand identity, editorial, packaging, art direction, and motion work.",
    images: ["/work/hero-gallery.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${playfair.variable} ${geistMono.variable}`}>
        <Navigation />
        {children}
        <Footer />
      </body>
    </html>
  );
}
