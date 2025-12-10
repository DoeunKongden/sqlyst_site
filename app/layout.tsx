import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SQLyst | Data-Driven Team",
  description:
    "SQLyst is a data-driven team of 7 members and 3 mentors, passionate about SQL, analytics, and building real-world data solutions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} antialiased text-zinc-900`}
      >
        <div className="flex min-h-screen flex-col">
          <header className="sticky top-0 z-20 border-b border-zinc-200 bg-white/80 backdrop-blur">
            <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3 md:px-10">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-500 text-xs font-semibold tracking-wide text-white">
                  SQL
                </div>
                <span className="text-sm font-semibold tracking-tight text-zinc-900 md:text-base">
                  SQLyst
                </span>
              </div>
              <nav className="hidden items-center gap-4 text-xs font-medium text-zinc-600 md:flex md:text-sm">
                <a href="#about" className="hover:text-zinc-900">
                  About
                </a>
                <a href="#team" className="hover:text-zinc-900">
                  Team
                </a>
                <a href="#mentors" className="hover:text-zinc-900">
                  Mentors
                </a>
                <a href="#contact" className="hover:text-zinc-900">
                  Contact
                </a>
              </nav>
            </div>
          </header>

          <main className="flex-1">{children}</main>

          <footer
            id="contact-footer"
            className="border-t border-zinc-200 bg-white py-6 text-xs text-zinc-500 md:text-sm"
          >
            <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-6 md:flex-row md:px-10">
              <p>© {new Date().getFullYear()} SQLyst. All rights reserved.</p>
              <p className="text-[0.7rem] md:text-xs">
                A student project team under Korea Software HRD Center, learning
                SQL, data, and real-world problem solving.
              </p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
