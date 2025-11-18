import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import Image from "next/image";
import GooeyNav from "./components/GooeyNav";
import MobileNav from "./components/MobileNav";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "For My Love",
  description: "A little love-themed website, made with ❤️",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased love-bg-full`}>
        <header className="mx-auto w-full max-w-5xl px-6 py-5 relative z-50">
          <nav className="flex items-center justify-between rounded-xl love-card px-5 py-3">
            <Link href="/" className="flex items-center gap-2">
              <Image src="/heart.svg" alt="heart" width={20} height={20} />
              <span className="text-lg font-semibold text-black">For My Love</span>
            </Link>
            <div className="hidden md:block" style={{ height: "56px", position: "relative" }}>
              <GooeyNav
                items={[
                  { label: "Home", href: "/" },
                  { label: "Letter", href: "/letter" },
                  { label: "Our Story", href: "/story" },
                  { label: "Gallery", href: "/gallery" },
                ]}
                particleCount={15}
                particleDistances={[90, 10]}
                particleR={100}
                initialActiveIndex={0}
                animationTime={600}
                timeVariance={300}
                colors={[1, 2, 3, 1, 2, 3, 1, 4]}
              />
            </div>
            <MobileNav
              items={[
                { label: "Home", href: "/" },
                { label: "Letter", href: "/letter" },
                { label: "Our Story", href: "/story" },
                { label: "Gallery", href: "/gallery" },
              ]}
            />
          </nav>
        </header>

        <main className="mx-auto w-full max-w-5xl px-6">
          {children}
        </main>

      </body>
    </html>
  );
}
