"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "My Work", href: "/work" },
  { label: "Contact", href: "/contact" },
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-[#DDE2E6] bg-[#F8F7F3]/95 backdrop-blur-md">
      <nav className="mx-auto flex min-h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">

        <Link href="/" className="flex flex-col leading-none">
          <span className="font-serif text-2xl font-semibold tracking-tight text-[#173F5F]">
            Salaam Ridwat<span className="text-[#D6A84B]">.</span>
          </span>

          <span className="mt-1.5 text-[9px] uppercase tracking-[0.19em] text-[#687784]">
            Website design & development
          </span>
        </Link>

        <div className="hidden items-center gap-9 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-[13px] transition ${
                pathname === link.href
                  ? "font-semibold text-[#173F5F]"
                  : "text-[#687784] hover:text-[#173F5F]"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          className="flex h-10 w-10 items-center justify-center border border-[#DDE2E6] text-xl text-[#173F5F] md:hidden"
        >
          {menuOpen ? "×" : "≡"}
        </button>
      </nav>

      {menuOpen && (
        <div className="border-t border-[#DDE2E6] bg-[#F8F7F3] px-5 py-4 md:hidden">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`block border-b border-[#DDE2E6] py-3 text-sm ${
                pathname === link.href
                  ? "font-semibold text-[#173F5F]"
                  : "text-[#687784]"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}