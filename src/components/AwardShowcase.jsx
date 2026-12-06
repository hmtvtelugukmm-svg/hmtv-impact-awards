
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function AwardShowcase() {
  return (
    <section className="relative overflow-hidden border-y border-[#c9a96e]/20 bg-[#0b0909] py-24 sm:py-32">
      {/* Ambient Background */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,169,110,0.10),transparent_65%)]" />

      <div className="relative mx-auto grid w-full max-w-[1200px] items-center gap-14 px-6 lg:grid-cols-2 lg:gap-20">

        {/* Trophy Image */}
        <motion.div
          initial={{ opacity: 0, y: 35, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[480px]"
        >
          <div className="absolute inset-8 rounded-full bg-[#d5b477]/15 blur-[90px]" />

          <div className="relative overflow-hidden border border-[#d5b477]/30 bg-black/30 p-2 shadow-[0_25px_100px_rgba(0,0,0,0.5)]">
            <Image
              src="/impact-award-trophy.png"
              alt="HMTV Impact Awards 2027 Trophy"
              width={1100}
              height={1400}
              priority={false}
              className="relative z-10 h-auto w-full object-contain"
            />
          </div>

          <div className="absolute -bottom-4 -right-4 -z-0 h-24 w-24 border-b border-r border-[#d5b477]/60" />
          <div className="absolute -left-4 -top-4 -z-0 h-24 w-24 border-l border-t border-[#d5b477]/60" />
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, x: 35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, delay: 0.15 }}
        >
          <span className="section-label">
            The Symbol of Recognition
          </span>

          <p className="mt-7 text-[10px] font-bold uppercase tracking-[4px] text-[#d5b477]">
            HMTV IMPACT AWARDS 2027
          </p>

          <h2 className="mt-5 font-[var(--font-heading)] text-5xl font-normal leading-[1.08] text-[#f5f2eb] sm:text-6xl">
            More Than
            <br />
            An Award.
            <br />
            <span className="text-[#d5b477]">
              A Legacy.
            </span>
          </h2>

          <div className="gold-divider mt-8" />

          <p className="mt-7 max-w-[480px] text-sm leading-8 text-white/60 sm:text-base">
            A symbol of excellence, dedication and meaningful
            contribution. The HMTV Impact Awards honour those
            who inspire change and make a lasting difference
            in society.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-5">
            <a
              href="#nomination"
              className="group inline-flex min-h-[54px] items-center gap-5 bg-[#d5b477] px-7 text-xs font-bold uppercase tracking-[1.5px] text-black transition hover:bg-[#efd39b]"
            >
              Nominate Now
              <ArrowUpRight
                size={17}
                className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </a>

            <span className="text-[10px] font-semibold tracking-[3px] text-white/40">
              HONOURING EXCELLENCE
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
