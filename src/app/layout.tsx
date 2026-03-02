import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Uday | Full Stack Developer & Adobe Specialist",
  description:
    "Portfolio of Uday — Full Stack Developer specializing in React, Next.js, Vue.js, Node.js, and Adobe Experience Cloud (AEM, AEP, AJO, Target, Analytics, Launch).",
  keywords: [
    "Full Stack Developer",
    "React",
    "Next.js",
    "Vue.js",
    "Node.js",
    "Adobe AEM",
    "AEP",
    "AJO",
    "Freelancer",
  ],
  authors: [{ name: "Uday" }],
  openGraph: {
    title: "Uday | Full Stack Developer & Adobe Specialist",
    description:
      "Full Stack Developer specializing in modern web technologies and Adobe Experience Cloud.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased noise-overlay bg-grid`}
      >
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
