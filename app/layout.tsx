import type { Metadata } from "next";
import { inter, merriweather } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Indo Novel Translation",
    template: "%s | Indo Novel Translation",
  },
  description:
    "Baca novel terjemahan (CN/KR/JP → ID) gratis - Platform novel terjemahan Indonesia terbaik",
  keywords: [
    "novel terjemahan",
    "novel china",
    "novel korea",
    "novel jepang",
    "baca gratis",
    "webnovel indonesia",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="dark">
      <body
        className={`${inter.variable} ${merriweather.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
