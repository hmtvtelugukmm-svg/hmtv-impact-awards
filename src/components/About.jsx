
"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const ease = [0.22, 1, 0.36, 1];

const highlights = [
  {
    number: "01",
    title: "Recognising Excellence",
    description:
      "Celebrating individuals and organisations whose achievements set inspiring examples.",
  },
  {
    number: "02",
    title: "Creating Impact",
    description:
      "Highlighting meaningful contributions towards society and community development.",
  },
  {
    number: "03",
    title: "Inspiring Generations",
    description:
      "Encouraging future leaders, innovators and achievers to make a difference.",
  },
];

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.1,
    },
  },
};

const reveal = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease },
  },
};

export default function About() {
  return (
    <section
      id="about"
      className="relative isolate overflow-hidden border-t border-white/[0.06] bg-[#090a0c] py-24 sm:py-28 lg:py-36"
    >
      {/* Background details */}
      <div className="pointer-events-none absolute -left-40 top-20 -z-10 h-[420px] w-[420px] rounded-full bg-[#c9a96e]/[0.045] blur-[130px]" />

      <div className="pointer-events-none absolute right-0 top-0 -z-10 h-full w-px bg-gradient-to-b from-transparent via-[#c9a96e]/20 to-transparent" />

      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-16 lg:grid-cols-[1fr_0.92fr] lg:gap-20 xl:gap-28">

          {/* LEFT: ABOUT CONTENT */}
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="relative"
          >
            <motion.div
              variants={reveal}
              className="mb-8 flex items-center gap-4"
            >
              <span className="h-px w-9 bg-[#c9a96e]" />
              <span className="text-[10px] font-bold uppercase tracking-[3.5px] text-[#d5b477] sm:text-xs">
                About The Awards
              </span>
              <span className="text-[10px] tracking-[2px] text-white/25">
                / 01
              </span>
            </motion.div>

            <motion.h2
              variants={reveal}
              className="max-w-[650px] font-[var(--font-heading)] text-[clamp(42px,5.3vw,72px)] font-normal leading-[1.08] tracking-[-2px] text-[#f5f2eb] sm:tracking-[-3px]"
            >
              Celebrating Those
              <br />
              Who Make a
              <br />
              <span className="text-[#d5b477]">Difference.</span>
            </motion.h2>

            <motion.div
              variants={reveal}
              className="mt-8 h-px w-20 bg-gradient-to-r from-[#d5b477] to-transparent"
            />

            <motion.p
              variants={reveal}
              className="mt-8 max-w-[620px] text-[14px] leading-[2] text-white/65 sm:text-[15px] sm:leading-[2.1]"
            >
              HMTV Impact Awards 2027 is an initiative to recognise
              outstanding individuals, organisations, entrepreneurs
              and institutions whose exceptional achievements and
              contributions are making a meaningful difference in society.
            </motion.p>

            <motion.p
              variants={reveal}
              className="mt-5 max-w-[620px] text-[13px] leading-[2] text-white/45 sm:text-[14px] sm:leading-[2.1]"
            >
              The awards celebrate excellence, leadership, innovation,
              dedication and social responsibility across diverse
              fields, while recognising those contributing to the
              development and progress of the district.
            </motion.p>

            <motion.div
              variants={reveal}
              className="mt-10 border-l border-[#c9a96e]/60 py-1 pl-5 sm:pl-7"
            >
              <p className="max-w-[540px] font-[var(--font-heading)] text-lg italic leading-relaxed text-[#e2c995] sm:text-xl">
                Every achievement has a story. Every story deserves recognition.
              </p>
            </motion.div>
          </motion.div>

          {/* RIGHT: AWARD HIGHLIGHTS */}
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="relative"
          >
            <motion.div
              variants={reveal}
              className="mb-7 flex items-end justify-between border-b border-white/10 pb-5"
            >
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[3px] text-[#d5b477]">
                  Our Purpose
                </p>
                <h3 className="mt-2 font-[var(--font-heading)] text-2xl text-white sm:text-3xl">
                  The Values We Honour
                </h3>
              </div>

              <span className="hidden text-[10px] tracking-[2px] text-white/30 sm:block">
                HMTV / 2027
              </span>
            </motion.div>

            <div className="space-y-4">
              {highlights.map((item) => (
                <motion.article
                  key={item.number}
                  variants={reveal}
                  whileHover={{ y: -4 }}
                  className="group relative overflow-hidden border border-white/[0.10] bg-gradient-to-br from-white/[0.045] to-white/[0.01] p-6 transition-colors duration-500 hover:border-[#c9a96e]/50 sm:p-8"
                >
                  {/* Hover background */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#c9a96e]/[0.07] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                  <div className="relative flex items-start gap-5 sm:gap-7">
                    <span className="font-[var(--font-heading)] text-3xl font-normal tracking-[-1px] text-[#c9a96e]/65 transition-colors duration-300 group-hover:text-[#e2c995] sm:text-4xl">
                      {item.number}
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-3">
                        <h3 className="font-[var(--font-heading)] text-xl text-white sm:text-[25px]">
                          {item.title}
                        </h3>

                        <ArrowUpRight
                          size={19}
                          strokeWidth={1.4}
                          className="shrink-0 text-[#c9a96e]/50 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#e2c995]"
                        />
                      </div>

                      <p className="mt-3 max-w-[440px] text-[12px] leading-[1.9] text-white/45 sm:text-[13px] sm:leading-[2]">
                        {item.description}
                      </p>

                      <div className="mt-6 h-px w-10 bg-[#c9a96e]/50 transition-all duration-500 group-hover:w-20 group-hover:bg-[#d5b477]" />
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>

            <motion.p
              variants={reveal}
              className="mt-6 text-right text-[9px] font-semibold uppercase tracking-[3px] text-white/25"
            >
              Excellence · Leadership · Impact
            </motion.p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
