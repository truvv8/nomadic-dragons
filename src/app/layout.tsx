import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "cyrillic"],
});

export const metadata: Metadata = {
  title: {
    default: "Nomadic Dragons FTC 25528",
    template: "%s | Nomadic Dragons FTC 25528",
  },
  description:
    "Nomadic Dragons FTC Team 25528. Houston Worlds 2026 Qualifiers. 14 members building the future of robotics through innovation, engineering, and community impact.",
  keywords: [
    "FTC",
    "FIRST Tech Challenge",
    "Nomadic Dragons",
    "25528",
    "robotics",
    "Houston Worlds",
  ],
  openGraph: {
    title: "Nomadic Dragons FTC 25528",
    description: "Houston Worlds 2026 Qualifiers. Innovation, Engineering, Impact.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
