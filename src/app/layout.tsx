import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "@/styles/globals.css";
import AOScall from "@/components/Aos";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Joshua Manese",
  description:
    "Joshua Manese is a passionate developer and designer specializing in creating innovative digital solutions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className={inter.className}>{children}</body>
      <AOScall />
    </html>
  );
}
