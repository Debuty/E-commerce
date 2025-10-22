import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ReduxProvider from "@/components/ReduxProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TechStore - Your Tech Shopping Destination",
  description: "Shop the latest tech products and accessories at great prices",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased flex flex-col min-h-screen`}
      >
        {/* ReduxProvider wraps everything to provide Redux state globally */}
        <ReduxProvider>
          <Header />
          <main className="flex-1 bg-gray-50 relative">
            {children}
            <BackToTop/>
          </main>
          <Footer />
          
        </ReduxProvider>
      </body>
    </html>
  );
}
