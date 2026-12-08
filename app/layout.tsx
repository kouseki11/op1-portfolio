import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F6F5F0",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://daksana.online"),
  title: {
    default: "Muhamad Fadhil Daksana (kouseki11) — Full-Stack, Go Backend & AI Native Engineer",
    template: "%s | Muhamad Fadhil Daksana",
  },
  description:
    "Portfolio of Muhamad Fadhil Daksana (kouseki11), Software Engineer with 3+ years architecting Go (Echo, Fiber) distributed backends, 25+ payment gateway aggregators (Airpay), RabbitMQ workers, and AI-native products (Kirinuki & Shiori).",
  keywords: [
    "Muhamad Fadhil Daksana",
    "Fadhil Daksana",
    "kouseki11",
    "Full-Stack Developer Indonesia",
    "Go Backend Engineer",
    "Golang Developer",
    "AI Native Engineer",
    "Payment Gateway Aggregator",
    "Kirinuki AI",
    "Shiori RAG",
    "Next.js Portfolio",
    "Bogor Software Engineer",
  ],
  authors: [{ name: "Muhamad Fadhil Daksana", url: "https://daksana.online" }],
  creator: "Muhamad Fadhil Daksana",
  publisher: "Muhamad Fadhil Daksana",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://daksana.online",
    siteName: "Muhamad Fadhil Daksana — Portfolio",
    title: "Muhamad Fadhil Daksana (kouseki11) — Full-Stack, Go Backend & AI Native Engineer",
    description:
      "3+ years architecting Go distributed backends, 25+ payment gateway aggregators, and AI-native products (Kirinuki & Shiori).",
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhamad Fadhil Daksana (kouseki11) — Full-Stack & AI Native Engineer",
    description:
      "Go distributed backends, 25+ payment gateways, RabbitMQ workers, and AI-native RAG/video products.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col selection:bg-[#F59E0B] selection:text-[#18181B]"
      >
        {children}
      </body>
    </html>
  );
}
