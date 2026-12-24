import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import {
  AmbientBackground,
  MotionProvider,
  ScrollProgress,
} from "@/components/MotionPrimitives";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Christopher Kartey — Web Developer, Designer & Cybersecurity Auditor",
  description:
    "Portfolio of Christopher Kartey, a Ghana-based Web Developer, UX/UI & Graphic Designer, and Cybersecurity & IT Auditor crafting secure, high-impact digital experiences.",
  keywords: [
    "Christopher Kartey",
    "Web Developer Ghana",
    "UX/UI Designer",
    "Graphic Designer",
    "Cybersecurity",
    "IT Auditor",
    "Next.js Portfolio",
  ],
  openGraph: {
    title: "Christopher Kartey — Web Developer, Designer & Cybersecurity Auditor",
    description:
      "Designing and engineering modern web experiences, distinct brand identities, and resilient digital systems.",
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
      className={`${inter.variable} ${jakarta.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-[#09090b] text-zinc-100 antialiased">
        <MotionProvider>
          <ScrollProgress />
          <AmbientBackground />
          <div className="relative z-10">{children}</div>
        </MotionProvider>
      </body>
    </html>
  );
}
