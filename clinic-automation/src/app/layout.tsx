import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { clinic } from "@/config/clinic";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: `Book an appointment — ${clinic.name}`, template: `%s · ${clinic.name}` },
  description: `Request an appointment at ${clinic.name}, ${clinic.city}. ${clinic.responsePromise}.`,
};

export const viewport: Viewport = { themeColor: "#0f3b4c", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">{children}</body>
    </html>
  );
}
