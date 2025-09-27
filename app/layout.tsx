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
  title: {
    default: "CCC - 현대적인 웹 애플리케이션",
    template: "%s | CCC"
  },
  description: "Next.js 15와 React 19를 활용한 고성능, 현대적인 웹 애플리케이션",
  keywords: ["Next.js", "React", "TypeScript", "웹 개발", "현대적", "고성능"],
  authors: [{ name: "CCC Team" }],
  creator: "CCC",
  publisher: "CCC",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("http://localhost:3000"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: "http://localhost:3000",
    title: "CCC - 현대적인 웹 애플리케이션",
    description: "Next.js 15와 React 19를 활용한 고성능, 현대적인 웹 애플리케이션",
    siteName: "CCC",
  },
  twitter: {
    card: "summary_large_image",
    title: "CCC - 현대적인 웹 애플리케이션",
    description: "Next.js 15와 React 19를 활용한 고성능, 현대적인 웹 애플리케이션",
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
