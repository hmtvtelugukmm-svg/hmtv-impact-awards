
"use client";

import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1];

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease },
  },
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate min-h-[780px] overflow-hidden bg-[#08090b] pt-[82px] lg:min-h-[850px]"
    >
      {/* Background */}
      <motion.div
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.2, ease }}
        className="absolute inset-0 -z-30 bg-cover bg-center"
        style={{
          backgroundImage: "url('/award-stage.jpg')",
          backgroundPosition: "center 43%",
        }}
      />

      {/* Dark overlays */}
      <div className="absolute inset-0 -z-20 bg-gradient-to-r from-[#08090b]/95 via-[#08090b]/80 to-[#08090b]/10" />
      <div className="absolute inset-0 -z-20 bg-gradient-to-t from-[#08090b]/90 via-transparent to-[#08090b]/20" />

      {/* Ambient light */}
      <motion.div
        className="pointer-events-none absolute right-[12%] top-[12%] -z-10 h-[420px] w-[420px] rounded-full bg-[#d6ad65]/10 blur-[120px]"
        animate={{ opacity: [0.25, 0.55, 0.25] }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <div className="container relative z-10 flex min-h-[698px] items-center py-16 lg:py-20">
        <div className="grid w-full items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">

          {/* LEFT CONTENT */}
          <motion.div
            initial="hidden"
            animate="visible"
            transition={{ staggerChildren: 0.1 }}
            className="max-w-[690px]"
          >
            {/* Event association */}
            <motion.div
              variants={reveal}
              className="mb-8 flex flex-wrap items-center gap-4"
            >
              <span className="border border-[#d5b477]/70 px-3 py-1.5 text-xs font-bold tracking-[2px] text-[#d5b477]">
                HMTV
              </span>
              <span className="h-px w-10 bg-[#d5b477]" />
              <span className="text-xs font-semibold uppercase tracking-[1.8px] text-white/75 sm:text-sm">
                In Association With The Hans India
              </span>
            </motion.div>

            {/* Intro */}
            <motion.p
              variants={reveal}
              className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#d5b477] sm:text-sm"
            >
              Celebrating Extraordinary Achievements
            </motion.p>

            {/* Main title */}
            <div className="overflow-hidden">
              <motion.h1
                initial={{ opacity: 0, y: 45 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.9, ease }}
                className="font-serif text-[clamp(64px,7.2vw,106px)] font-normal leading-[0.91] tracking-[-2px] sm:tracking-[-3px]"
              >
                <span className="block text-white">IMPACT</span>
                <span className="mt-2 block text-[#d9b875]">
                  AWARDS<span className="text-white">.</span>
                </span>
              </motion.h1>
            </div>

            {/* Edition */}
            <motion.div
              variants={reveal}
              className="mt-7 flex items-center gap-4"
            >
              <span className="text-base font-bold tracking-[4px] text-white sm:text-lg">
                HMTV
              </span>
              <span className="h-6 w-px bg-[#d5b477]/60" />
              <span className="text-base font-bold tracking-[4px] text-[#d5b477] sm:text-lg">
                2027
              </span>
              <span className="border border-[#d5b477]/50 px-3 py-1 text-[9px] font-bold uppercase tracking-[1.5px] text-[#d5b477]">
                First Edition
              </span>
            </motion.div>

            {/* Tagline */}
            <motion.div variants={reveal} className="mt-7">
              <p className="font-sans text-[25px] font-semibold leading-tight tracking-[-0.7px] text-white sm:text-[29px]">
                Honouring Excellence.
              </p>
              <p className="mt-1 font-serif text-[25px] italic leading-tight text-[#d9b875] sm:text-[29px]">
                Inspiring Impact.
              </p>
            </motion.div>

            {/* Description */}
            <motion.p
              variants={reveal}
              className="mt-5 max-w-[540px] text-[15px] leading-[1.9] text-white/70 sm:text-base"
            >
              Recognising exceptional individuals, visionary leaders and
              organisations creating a meaningful difference in society
              through their achievements, leadership and contributions.
            </motion.p>

            {/* Actions */}
            <motion.div
              variants={reveal}
              className="mt-8 flex flex-wrap gap-4"
            >
              <motion.a
                href="#nomination"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex min-h-[56px] items-center gap-4 bg-[#d5b477] px-8 text-xs font-bold uppercase tracking-[1.5px] text-[#111] transition-colors hover:bg-[#efd39b]"
              >
                Nominate Now
                <span className="text-lg">↗</span>
              </motion.a>

              <motion.a
                href="#about"
                whileHover={{
                  y: -3,
                  borderColor: "#d5b477",
                  backgroundColor: "rgba(213,180,119,0.08)",
                }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex min-h-[56px] items-center gap-4 border border-white/35 px-8 text-xs font-bold uppercase tracking-[1.5px] text-white transition-colors"
              >
                Explore Awards
                <span className="text-lg">→</span>
              </motion.a>
            </motion.div>

            {/* Event information */}
            <motion.div
              variants={reveal}
              className="mt-10 grid max-w-[690px] grid-cols-1 border-y border-white/15 sm:grid-cols-2"
            >
              <div className="flex items-center gap-4 py-5 sm:border-r sm:border-white/15 sm:pr-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#d5b477]/40 text-[#d5b477]">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="h-5 w-5"
                  >
                    <rect x="3" y="5" width="18" height="16" rx="2" />
                    <path d="M16 3v4M8 3v4M3 10h18" />
                  </svg>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[2px] text-[#d5b477]">
                    Event Date
                  </p>
                  <p className="mt-1.5 text-base font-semibold text-white">
                    03 January 2027
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 border-t border-white/15 py-5 sm:border-t-0 sm:pl-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#d5b477]/40 text-[#d5b477]">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="h-5 w-5"
                  >
                    <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[2px] text-[#d5b477]">
                    Event Venue
                  </p>
                  <p className="mt-1.5 max-w-[220px] text-base font-semibold leading-6 text-white">
                    Usha Hari Convention Hall, Khammam
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT SIDE - Visual breathing space */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.65, duration: 1, ease }}
            className="pointer-events-none relative hidden min-h-[500px] items-end justify-end lg:flex"
          >
            <div className="absolute bottom-10 right-0 text-right">
              <p className="text-[11px] font-semibold tracking-[5px] text-white/60">
                A CELEBRATION OF
              </p>
              <p className="mt-2 font-serif text-[clamp(42px,5vw,68px)] font-normal tracking-[-2px] text-white/35">
                EXCELLENCE
              </p>
              <div className="ml-auto mt-4 h-px w-24 bg-[#d5b477]/70" />
              <p className="mt-4 text-[10px] tracking-[4px] text-[#d5b477]">
                HMTV IMPACT AWARDS 2027
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom line */}
      <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#d5b477]/60 to-transparent" />
    </section>
  );
}
