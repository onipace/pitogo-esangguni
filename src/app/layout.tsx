import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Providers from "./providers";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sangguniang Bayan ng Pitogo | Municipality of Pitogo, Quezon",
  description:
    "Official portal of the Sangguniang Bayan ng Pitogo, Province of Quezon. Browse municipal ordinances, meet your council members, and access eSANGGUNI AI-powered governance tools.",
  openGraph: {
    title: "Sangguniang Bayan ng Pitogo | Municipality of Pitogo, Quezon",
    description:
      "Official portal of the Sangguniang Bayan ng Pitogo. Browse municipal ordinances and access AI-powered governance tools.",
    locale: "en_PH",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
