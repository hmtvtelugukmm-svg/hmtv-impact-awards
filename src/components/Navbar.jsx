
"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Award Categories", href: "#categories" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -35, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.09] bg-[#08090b]/95 backdrop-blur-2xl"
    >
      <div className="mx-auto flex h-[84px] w-full max-w-[1440px] items-center justify-between px-5 sm:px-8 xl:px-12">

        {/* Brand Logo */}
        <a
          href="#home"
          className="group flex shrink-0 items-center gap-3.5"
        >
          <div className="relative h-[62px] w-[52px] shrink-0 overflow-hidden">
            <Image
              src="/impact-award-trophy.png"
              alt="HMTV Impact Awards 2027 Trophy"
              fill
              sizes="52px"
              className="object-contain transition-transform duration-500 group-hover:scale-105"
              priority
            />
          </div>

          <div className="leading-none">
            <p className="font-[var(--font-heading)] text-[23px] tracking-[1px] text-white">
              HMTV
            </p>

            <p className="mt-[7px] whitespace-nowrap text-[8px] font-semibold tracking-[2.8px] text-[#d5b477]">
              IMPACT AWARDS 2027
            </p>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-7 xl:flex 2xl:gap-9">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="group relative py-3 text-[10px] font-semibold uppercase tracking-[1.4px] text-white/65 transition-colors duration-300 hover:text-[#e5c991]"
            >
              {link.label}

              <span className="absolute bottom-0 left-0 h-px w-0 bg-[#d5b477] transition-all duration-500 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <a
          href="#nomination"
          className="group hidden h-[46px] shrink-0 items-center gap-5 border border-[#d5b477]/80 px-5 text-[10px] font-bold uppercase tracking-[1.5px] text-[#e6c990] transition-all duration-300 hover:bg-[#d5b477] hover:text-[#101010] xl:inline-flex"
        >
          Nominate Now

          <ArrowUpRight
            size={15}
            className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </a>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          className="flex h-11 w-11 items-center justify-center border border-white/15 text-[#d5b477] transition-colors hover:border-[#d5b477] xl:hidden"
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{
              duration: 0.35,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="overflow-hidden border-t border-white/10 bg-[#090a0c] xl:hidden"
          >
            <div className="mx-auto flex max-w-[1440px] flex-col px-6 py-5 sm:px-8">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.06 }}
                  className="flex items-center border-b border-white/[0.07] py-4 text-[11px] font-semibold uppercase tracking-[1.6px] text-white/75 transition-colors hover:text-[#d5b477]"
                >
                  <span className="mr-5 text-[9px] tracking-widest text-[#d5b477]/60">
                    0{index + 1}
                  </span>

                  {link.label}
                </motion.a>
              ))}

              <a
                href="#nomination"
                onClick={() => setMenuOpen(false)}
                className="mt-6 flex h-12 items-center justify-center gap-3 bg-[#d5b477] text-[10px] font-bold uppercase tracking-[1.6px] text-[#101010]"
              >
                Nominate Now
                <ArrowUpRight size={16} />
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
