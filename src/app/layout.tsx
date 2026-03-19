import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "sCMOS Imaging - Custom Camera Modules for Bioimaging and Microscopy",
    template: "%s | sCMOS Imaging"
  },
  description: "Luxembourg-based startup developing custom sCMOS camera modules for bioimaging, microscopy, and research applications. Engineering-driven custom development solutions.",
  keywords: ["sCMOS", "camera modules", "bioimaging", "microscopy", "scientific imaging", "custom camera", "research instruments", "Luxembourg"],
  authors: [{ name: "sCMOS Imaging" }],
  creator: "sCMOS Imaging",
  publisher: "sCMOS Imaging",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://scmos-imaging.com",
    siteName: "sCMOS Imaging",
    title: "sCMOS Imaging - Custom Camera Modules for Bioimaging and Microscopy",
    description: "Luxembourg-based startup developing custom sCMOS camera modules for bioimaging, microscopy, and research applications.",
  },
  twitter: {
    card: "summary_large_image",
    title: "sCMOS Imaging - Custom Camera Modules",
    description: "Custom sCMOS camera modules for bioimaging and microscopy",
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full antialiased`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
