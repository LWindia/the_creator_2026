import type { Metadata } from "next";
import React from "react";
import localFont from "next/font/local";
import { Roboto } from 'next/font/google';
import "./globals.css";
import Navbar from "@/components/customComponents/Navbar";
import Footer from "@/components/customComponents/Footer";
import Footer2 from "@/components/customComponents/Footer2";
import Footer3 from "@/components/Footer3";
import WhatsAppBot from "@/components/customComponents/Whatsapp/Whatsapp";

import Script from "next/script";
const roboto = Roboto({
  weight: ['400', '700'],
  style: ['normal', 'italic'],
  subsets: ['latin'],
  display: 'swap',
})

const khandFont = localFont(
  {
    src: './fonts/Khand-SemiBold.woff',
    weight: '100 900',
  }

)

// https://www.thecreator.one/
export const metadata: Metadata = {
  title: "Summer Internship 2026– The Creator | Industrial Training Program",
  description: "Join The Creator 2026 Summer Internship & Industrial Training Program for engineering students. Gain hands-on experience in trending technologies, work on real projects, and connect with industry mentors.",
  icons: {
    icon: '/assets/logo2.webp',
    shortcut: '/assets/logo2.webp',
    apple: '/assets/logo2.webp',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
       {/* Google Analytics Script */}
       <Script src="https://www.googletagmanager.com/gtag/js?id=AW-1011251689" strategy="afterInteractive" />
       <Script src="https://www.googletagmanager.com/gtag/js?id=G-2GGKCMT91V" strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-1011251689');
            gtag('config', 'G-2GGKCMT91V');
          `}
        </Script>
        </head>
      <body
        className={`${khandFont.className}  bg-black overflow-x-hidden antialiased`}
      >

        <div className="overflow-x-hidden">
        <Navbar/>
        {children}
        <WhatsAppBot/>
        <Footer/>
        <Footer3/>
        {/* <Footer2/> */}
        </div>
      </body>
    </html>
  );
}
