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
  title: "Nasar Khan Cement Traders | Cement, Paints & Building Materials",
  description:
    "Nasar Khan Cement Traders in Thukkuguda, Telangana. Quality cement, paints, electrical products, plumbing, hardware and construction materials at competitive prices.",
  keywords: [
    "Nasar Khan Cement Traders",
    "cement shop in Thukkuguda",
    "cement dealers Thukkuguda",
    "building materials Thukkuguda",
    "cement dealers Maheswaram",
    "construction materials Rangareddy",
    "paints Thukkuguda",
    "plumbing hardware Thukkuguda",
  ],
    verification: {
    google: "3lNqDifoVHwNkVzQKygJd-zhSuLEizdeK28XJbeznpU",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}