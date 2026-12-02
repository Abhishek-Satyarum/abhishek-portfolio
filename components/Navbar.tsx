"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Journey", href: "/journey" },
  { label: "Moments", href: "/moments" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-[#0d1016]/85 backdrop-blur-2xl">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-6">
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="text-base font-semibold tracking-tight text-white"
        >
          Abhishek<span className="text-violet-400">.</span>
        </Link>

        <div className="hidden items-center gap-9 md:flex">
          {navItems.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(item.href));

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-[13px] transition-colors ${
                  active
                    ? "font-semibold text-violet-400"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        <Link
          href="/contact"
          className="hidden items-center gap-2 text-sm text-zinc-300 transition-colors hover:text-violet-400 md:flex"
        >
          Let's connect <ArrowUpRight size={16} />
        </Link>

        <button
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          className="rounded-lg border border-white/10 p-2 text-zinc-300 transition hover:border-violet-400/40 hover:text-white md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
      </nav>

      {menuOpen && (
        <div className="border-t border-white/[0.06] bg-[#0d1016] px-5 py-5 md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col gap-5">
            {navItems.map((item) => {
              const active =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href));

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`text-sm transition-colors ${
                    active ? "font-semibold text-violet-400" : "text-zinc-300"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            <Link
              href="/#contact"
              onClick={() => setMenuOpen(false)}
              className="inline-flex w-fit items-center gap-2 text-sm font-medium text-violet-300"
            >
              Let's connect <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
