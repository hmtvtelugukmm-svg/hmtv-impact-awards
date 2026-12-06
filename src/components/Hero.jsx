
"use client";

import { motion } from "framer-motion";
import {
  CalendarDays,
  MapPin,
  ArrowUpRight,
  ArrowRight,
} from "lucide-react";

const ease = [0.22, 1, 0.36, 1];

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.11,
      delayChildren: 0.2,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease },
  },
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate min-h-screen overflow-hidden bg-[#08090b] pt-[76px]"
    >
      {/* Trophy Background */}
      <motion.div
        initial={{ scale: 1.07 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2, ease }}
        className="hero-background absolute inset-0 z-0"
        style={{
          backgroundImage: "url('/award-stage.jpg')",
        }}
      />

      {/* Cinematic Overlays */}
      <div className="hero-overlay pointer-events-none absolute inset-0 z-10" />

      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#070809]/90 via-transparent to-[#070809]/20" />

      {/* Ambient Gold Light */}
      <motion.div
        className="pointer-events-none absolute right-[10%] top-[15%] z-10 h-[400px] w-[400px] rounded-full bg-[#d5b477]/10 blur-[130px]"
        animate={{ opacity: [0.2, 0.45, 0.2] }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Main Content */}
      <div className="relative z-20 mx-auto flex min-h-[calc(100svh-76px)] w-full max-w-[1440px] items-center px-6 py-16 sm:px-10 lg:px-16 xl:px-20">
        <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-8">

          {/* LEFT CONTENT */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="visible"
            className="relative z-10 w-full max-w-[680px]"
          >
            {/* Association */}
            <motion.div
              variants={item}
              className="mb-6 flex flex-wrap items-center gap-3 sm:mb-7 sm:gap-4"
            >
              <span className="border border-[#d5b477]/70 px-3 py-1.5 font-[var(--font-heading)] text-xs font-semibold tracking-[2px] text-[#d5b477]">
                HMTV
              </span>

              <span className="h-px w-9 bg-[#d5b477]/80" />

              <span className="text-[10px] font-semibold uppercase tracking-[1.5px] text-white/70 sm:text-xs sm:tracking-[2px]">
                In Association With The Hans India
              </span>
            </motion.div>

            {/* Eyebrow */}
            <motion.p
              variants={item}
              className="mb-4 text-[10px] font-bold uppercase tracking-[2.5px] text-[#d5b477] sm:text-xs sm:tracking-[3.5px]"
            >
              Celebrating Extraordinary Achievements
            </motion.p>

            {/* Main Heading */}
            <motion.h1
              variants={item}
              className="font-[var(--font-heading)] text-[clamp(58px,7.2vw,108px)] font-normal leading-[0.88] tracking-[-2px] sm:tracking-[-4px]"
            >
              <span className="block whitespace-nowrap text-[#f8f6f1]">
                IMPACT
              </span>

              <span className="mt-2 block whitespace-nowrap text-[#d9b875]">
                AWARDS<span className="text-white">.</span>
              </span>
            </motion.h1>

            {/* Edition */}
            <motion.div
              variants={item}
              className="mt-6 flex flex-wrap items-center gap-4"
            >
              <span className="text-sm font-bold tracking-[3.5px] text-white">
                HMTV
              </span>

              <span className="h-5 w-px bg-[#d5b477]/60" />

              <span className="text-sm font-bold tracking-[3.5px] text-[#d5b477]">
                2027
              </span>

              <span className="border border-[#d5b477]/50 px-2.5 py-1 text-[8px] font-bold uppercase tracking-[1.5px] text-[#d5b477]">
                First Edition
              </span>
            </motion.div>

            {/* Tagline */}
            <motion.div variants={item} className="mt-5">
              <p className="font-[var(--font-body)] text-[23px] font-semibold leading-tight text-white sm:text-[28px]">
                Honouring Excellence.
              </p>

              <p className="mt-1 font-[var(--font-heading)] text-[24px] italic leading-tight text-[#d9b875] sm:text-[29px]">
                Inspiring Impact.
              </p>
            </motion.div>

            {/* Description */}
            <motion.p
              variants={item}
              className="mt-4 max-w-[520px] text-[13px] leading-[1.85] text-white/75 sm:text-[15px]"
            >
              Recognising exceptional individuals, visionary leaders and
              organisations creating a meaningful difference in society
              through their achievements, leadership and contributions.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={item}
              className="mt-6 flex flex-wrap items-center gap-3"
            >
              <motion.a
                href="#nomination"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.97 }}
                className="group inline-flex min-h-[52px] items-center gap-4 bg-[#d5b477] px-6 text-[10px] font-bold uppercase tracking-[1.5px] text-[#111] transition-colors hover:bg-[#efd39b] sm:px-8"
              >
                Nominate Now
                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </motion.a>

              <motion.a
                href="#categories"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.97 }}
                className="group inline-flex min-h-[52px] items-center gap-4 border border-white/30 px-6 text-[10px] font-bold uppercase tracking-[1.5px] text-white transition-all hover:border-[#d5b477] hover:bg-white/[0.04] sm:px-8"
              >
                Explore Awards
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </motion.a>
            </motion.div>

            {/* Event Information */}
            <motion.div
              variants={item}
              className="mt-7 grid w-full max-w-[680px] grid-cols-1 border-y border-white/15 sm:grid-cols-2"
            >
              <div className="flex items-center gap-4 py-4 sm:border-r sm:border-white/15 sm:pr-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#d5b477]/40 text-[#d5b477]">
                  <CalendarDays size={19} strokeWidth={1.4} />
                </div>

                <div>
                  <p className="text-[9px] font-bold uppercase tracking-[2px] text-[#d5b477]">
                    Event Date
                  </p>
                  <p className="mt-1.5 text-sm font-semibold text-white sm:text-base">
                    03 January 2027
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 border-t border-white/15 py-4 sm:border-t-0 sm:pl-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#d5b477]/40 text-[#d5b477]">
                  <MapPin size={19} strokeWidth={1.4} />
                </div>

                <div>
                  <p className="text-[9px] font-bold uppercase tracking-[2px] text-[#d5b477]">
                    Event Venue
                  </p>
                  <p className="mt-1.5 max-w-[220px] text-sm font-semibold leading-5 text-white sm:text-base">
                    Usha Hari Convention Hall, Khammam
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT SIDE EDITORIAL TEXT */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7, duration: 1.1, ease }}
            className="pointer-events-none relative hidden min-h-[520px] items-end justify-end lg:flex"
          >
            <div className="absolute bottom-[15%] right-0 text-right">
              <p className="text-[9px] font-semibold tracking-[6px] text-white/65">
                A CELEBRATION OF
              </p>

              <p className="mt-3 font-[var(--font-heading)] text-[clamp(40px,4.5vw,66px)] font-normal tracking-[-2px] text-white/45">
                EXCELLENCE
              </p>

              <div className="ml-auto mt-5 h-px w-24 bg-[#d5b477]" />

              <p className="mt-4 text-[9px] font-medium tracking-[4px] text-[#d5b477]">
                HMTV IMPACT AWARDS 2027
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Gold Line */}
      <div className="pointer-events-none absolute bottom-0 left-0 z-30 h-px w-full bg-gradient-to-r from-transparent via-[#d5b477]/60 to-transparent" />
    </section>
  );
}
