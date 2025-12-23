import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { categories } from "@/data/projects";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "900"],
  display: "swap"
});

export const metadata: Metadata = {
  title: "NOVALIS | AI Creative Portfolio",
  description: "Automated Creativity. Swiss Design. Future Intelligence.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} antialiased bg-white text-black min-h-screen flex flex-col`}>
        {/* Fixed Background Grid */}
        <div className="fixed inset-0 pointer-events-none z-0 w-full max-w-[1920px] mx-auto border-x border-black/5 bg-grid-pattern opacity-50"></div>

        {/* Sticky Header - Swiss Functionalism */}
        <header className="fixed top-0 left-0 w-full z-50 bg-white/95 backdrop-blur-sm border-b border-black">
          <div className="w-full max-w-[1920px] mx-auto grid grid-cols-12 h-16 md:h-20 items-stretch">
            {/* Logo Area */}
            <div className="col-span-6 md:col-span-3 border-r border-black flex items-center px-4 md:px-6">
              <Link href="/" className="text-xl md:text-2xl font-black tracking-tighter uppercase leading-none hover:text-red-600 transition-colors">
                NOVALIS
              </Link>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden md:flex col-span-9 items-center justify-end">
              {categories.map((category) => (
                <Link
                  key={category}
                  href={`/${category}`}
                  className="h-full flex items-center px-8 border-l border-black/10 text-xs font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-colors"
                >
                  {category}
                </Link>
              ))}
            </nav>

            {/* Mobile Menu Icon (Placeholder for functionality) */}
            <div className="col-span-6 md:hidden flex items-center justify-end px-4 border-l border-black/10">
              <span className="text-xs font-bold uppercase tracking-widest">Menu</span>
            </div>
          </div>
        </header>

        {/* Main Content Wrapper */}
        <main className="relative z-10 w-full max-w-[1920px] mx-auto flex-grow flex flex-col pt-16 md:pt-20 border-x border-black">
          {children}
        </main>

        {/* Footer - Minimalist Data Block */}
        <footer className="relative z-10 w-full max-w-[1920px] mx-auto border-t border-black bg-black text-white">
          <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-12">
            <div className="col-span-1 md:col-span-2 lg:col-span-6 p-6 md:p-12 border-b md:border-b-0 md:border-r border-white/20">
              <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase mb-4">
                Constructing<br />Intelligence.
              </h2>
            </div>
            <div className="col-span-1 md:col-span-1 lg:col-span-3 p-6 md:p-12 border-b md:border-b-0 md:border-r border-white/20 flex flex-col justify-between">
              <div className="text-xs font-bold uppercase tracking-widest text-neutral-400 mb-4">Contact</div>
              <a href="mailto:contact@novalis.ai" className="text-lg font-medium hover:text-red-500 transition-colors">contact@novalis.ai</a>
            </div>
            <div className="col-span-1 md:col-span-1 lg:col-span-3 p-6 md:p-12 flex flex-col justify-between">
              <div className="text-xs font-bold uppercase tracking-widest text-neutral-400 mb-4">System</div>
              <div className="text-sm font-medium">
                &copy; {new Date().getFullYear()} NOVALIS<br />
                Swiss Style / Grid System
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
