
"use client";

import { useState } from "react";

const navLinks = [
  { label: "HOME", href: "#home" },
  { label: "ABOUT", href: "#about" },
  { label: "AWARD CATEGORIES", href: "#categories" },
  { label: "SELECTION", href: "#selection" },
  { label: "CONTACT", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#08090b]/95 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] w-full max-w-[1440px] items-center justify-between px-5 sm:px-8 xl:px-12">

        {/* Brand */}
        <a href="#home" className="flex shrink-0 items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center border border-[#d5b477] text-xl font-semibold text-[#d5b477]">
            H
          </div>

          <div className="leading-none">
            <p className="font-[var(--font-heading)] text-[21px] font-semibold tracking-[1px] text-white">
              HMTV
            </p>
            <p className="mt-[6px] whitespace-nowrap text-[9px] font-semibold tracking-[2.5px] text-[#d5b477]">
              IMPACT AWARDS 2027
            </p>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-5 xl:flex 2xl:gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="whitespace-nowrap text-[11px] font-semibold tracking-[1.2px] text-white/70 transition-colors duration-300 hover:text-[#e3c58e]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <a
          href="#nomination"
          className="hidden h-11 shrink-0 items-center justify-center border border-[#d5b477] bg-[#d5b477] px-6 text-[11px] font-bold tracking-[1.2px] text-[#111] transition-all duration-300 hover:border-[#f0d49b] hover:bg-[#f0d49b] xl:inline-flex"
        >
          NOMINATE NOW
          <span className="ml-3 text-base">↗</span>
        </a>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="flex h-10 w-10 shrink-0 flex-col items-center justify-center gap-[6px] border border-white/20 xl:hidden"
        >
          <span
            className={`h-px w-5 bg-[#d5b477] transition-all duration-300 ${
              menuOpen ? "translate-y-[3.5px] rotate-45" : ""
            }`}
          />
          <span
            className={`h-px w-5 bg-[#d5b477] transition-all duration-300 ${
              menuOpen ? "-translate-y-[3.5px] -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile Navigation */}
      <div
        className={`overflow-hidden border-t border-white/10 bg-[#0b0c0f] transition-all duration-300 xl:hidden ${
          menuOpen ? "max-h-[420px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="mx-auto flex max-w-[1440px] flex-col px-6 py-5 sm:px-8">
          {navLinks.map((link, index) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="border-b border-white/[0.07] py-4 text-[12px] font-semibold tracking-[1.5px] text-white/75 transition-colors hover:text-[#d5b477]"
            >
              <span className="mr-4 text-[10px] text-[#d5b477]/60">
                0{index + 1}
              </span>
              {link.label}
            </a>
          ))}

          <a
            href="#nomination"
            onClick={() => setMenuOpen(false)}
            className="mt-5 flex h-12 items-center justify-center gap-3 bg-[#d5b477] text-[11px] font-bold tracking-[1.5px] text-[#111]"
          >
            NOMINATE NOW <span>↗</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
