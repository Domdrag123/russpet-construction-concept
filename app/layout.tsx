import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://domdrag123.github.io/russpet-construction-concept/"),
  title: "Commercial General Contractor Calgary | Russpet Construction",
  description:
    "Russpet Construction is a Calgary commercial general contractor delivering design-build, construction management, renovations, tenant improvements, additions, and site upgrades across Alberta.",
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    title: "Russpet Construction | Commercial General Contractor",
    description: "Commercial construction across Alberta, built on integrity.",
    type: "website",
    locale: "en_CA",
    images: [{ url: "https://domdrag123.github.io/russpet-construction-concept/og.png", width: 1536, height: 1024, alt: "Russpet Construction website concept" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Russpet Construction | Commercial General Contractor",
    description: "Commercial construction across Alberta, built on integrity.",
    images: ["https://domdrag123.github.io/russpet-construction-concept/og.png"],
  },
  icons: {
    icon: "/russpet-construction-concept/images/russpet/logo.jpg",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>{children}</body>
    </html>
  );
}
