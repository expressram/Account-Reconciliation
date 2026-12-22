import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Closeflow | Account Reconciliation",
  description: "Financial close and account reconciliation workspace",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="bg-slate-50 font-sans text-slate-950 antialiased">
        <div className="min-h-screen md:grid md:grid-cols-[15rem_minmax(0,1fr)]">
          <aside className="bg-[#17152b] px-5 py-6 text-white">
            <Link href="/" className="flex items-center gap-3 font-semibold">
              <span
                aria-hidden="true"
                className="grid size-9 place-items-center rounded-xl bg-violet-600"
              >
                C
              </span>
              Closeflow
            </Link>

            <nav aria-label="Main navigation" className="mt-6 flex gap-2 text-sm md:flex-col">
              <Link href="/" className="rounded-lg px-3 py-2.5 hover:bg-white/10">
                Home
              </Link>
              <Link href="/profiles" className="rounded-lg px-3 py-2.5 hover:bg-white/10">
                Profiles
              </Link>
              <Link href="/destinations" className="rounded-lg px-3 py-2.5 hover:bg-white/10">
  All destinations
</Link>
            </nav>
          </aside>

          <div className="min-w-0">
            <header className="border-b border-slate-200 bg-white px-6 py-4 text-sm font-medium text-slate-600">
              Financial close
            </header>
            {children}
          </div>
        </div>
      </body>
    </html>
  );
}