"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { CloseIcon, MenuIcon, MessageCircleIcon } from "@/components/ui/Icons";
import Container from "@/components/ui/Container";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Journey", href: "/journey" },
  { label: "Moments", href: "/moments" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  function isActive(href: string) {
    return pathname === href || (href !== "/" && pathname.startsWith(href));
  }

  return (
    <header className="site-header">
      <Container className="site-nav">
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="brand"
          aria-label="Abhishek Satyarum home"
        >
          <Image
            src="/images/abk-logo.webp"
            alt="Abhishek Satyarum ABK logo"
            width={174}
            height={82}
            className="brand-logo"
          />
        </Link>

        <nav className="nav-links" aria-label="Primary navigation">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className="nav-link"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/contact"
          className="nav-contact nav-contact-desktop"
        >
          <MessageCircleIcon size={16} aria-hidden="true" />
          <span>Let&apos;s connect</span>
        </Link>

        <button
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          className="mobile-menu-button"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? (
            <CloseIcon size={19} aria-hidden="true" />
          ) : (
            <MenuIcon size={19} aria-hidden="true" />
          )}
        </button>
      </Container>

      {menuOpen && (
        <Container>
          <nav
            id="mobile-navigation"
            className="mobile-nav"
            aria-label="Mobile navigation"
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
                className="nav-link"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="nav-link"
            >
              Let&apos;s connect
            </Link>
          </nav>
        </Container>
      )}
    </header>
  );
}
