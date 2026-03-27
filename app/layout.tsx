import type { Metadata } from "next";
import { Nunito, Sora } from "next/font/google";
import "./globals.css";

const sora = Sora({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["600", "700", "800"]
});

const nunito = Nunito({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"]
});

export const metadata: Metadata = {
  title: "MBG Converter 3D",
  description: "Interactive converter untuk memahami skala anggaran dalam unit MBG."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className={`${sora.variable} ${nunito.variable} antialiased`}>{children}</body>
    </html>
  );
}
