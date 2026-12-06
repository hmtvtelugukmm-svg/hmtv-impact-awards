
"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const categories = [
  {
    number: "01",
    title: "Business & Entrepreneurship",
    description:
      "Honouring visionary entrepreneurs and business leaders driving growth and innovation.",
  },
  {
    number: "02",
    title: "Healthcare & Medical",
    description:
      "Recognising healthcare professionals and institutions dedicated to improving lives.",
  },
  {
    number: "03",
    title: "Education Award",
    description:
      "Celebrating educators and institutions shaping knowledge and future generations.",
  },
  {
    number: "04",
    title: "Social Service & NGO",
    description:
      "Honouring individuals and organisations creating positive social change.",
  },
  {
    number: "05",
    title: "Industry & Manufacturing",
    description:
      "Recognising industrial excellence, manufacturing achievements and economic contribution.",
  },
  {
    number: "06",
    title: "Retail & Service Sector",
    description:
      "Celebrating outstanding businesses delivering exceptional products and services.",
  },
  {
    number: "07",
    title: "Women & Youth Inspiring",
    description:
      "Honouring inspiring women and young achievers making a meaningful difference.",
  },
  {
    number: "08",
    title: "Public Service & Leadership",
    description:
      "Recognising dedicated leaders and public servants contributing to society.",
  },
  {
    number: "09",
    title: "Environment & Innovation",
    description:
      "Celebrating environmental responsibility, innovative thinking and sustainable initiatives.",
  },
  {
    number: "10",
    title: "Special Honours",
    description:
      "Recognising exceptional achievements and extraordinary contributions across fields.",
  },
];

const ease = [0.22, 1, 0.36, 1];

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

const cardReveal = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease },
  },
};

export default function Categories() {
  return (
    <section
      id="categories"
      className="relative isolate overflow-hidden border-t border-white/[0.06] bg-[#0d0f12] py-24 sm:py-28 lg:py-36"
    >
      {/* Background accents */}
      <div className="pointer-events-none absolute -right-40 top-0 -z-10 h-[500px] w-[500px] rounded-full bg-[#c9a96e]/[0.045] blur-[140px]" />

      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">

        {/* SECTION HEADER */}
        <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-10 lg:flex-row lg:items-end lg:pb-12">

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease }}
          >
            <div className="mb-7 flex items-center gap-4">
              <span className="h-px w-9 bg-[#c9a96e]" />
              <span className="text-[10px] font-bold uppercase tracking-[3.5px] text-[#d5b477] sm:text-xs">
                The Award Categories
              </span>
              <span className="text-[10px] tracking-[2px] text-white/25">
                / 02
              </span>
            </div>

            <h2 className="max-w-[720px] font-[var(--font-heading)] text-[clamp(40px,5.2vw,68px)] font-normal leading-[1.1] tracking-[-2px] text-[#f5f2eb] sm:tracking-[-3px]">
              Celebrating Excellence
              <br />
              Across{" "}
              <span className="text-[#d5b477]">Every Field.</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15, duration: 0.8, ease }}
            className="flex max-w-[420px] items-end gap-5 lg:pb-2"
          >
            <div className="hidden h-16 w-px shrink-0 bg-[#c9a96e]/50 sm:block" />

            <div>
              <p className="text-[14px] leading-[2] text-white/55 sm:text-[15px]">
                Ten distinguished categories recognising exceptional
                achievements, leadership, innovation and contributions
                towards society.
              </p>

              <p className="mt-4 text-[10px] font-semibold uppercase tracking-[2.5px] text-[#d5b477]">
                One Platform. Ten Fields of Excellence.
              </p>
            </div>
          </motion.div>
        </div>

        {/* CATEGORY COUNT */}
        <div className="flex items-center justify-between py-7">
          <p className="text-[10px] font-semibold uppercase tracking-[2.5px] text-white/40">
            Explore Award Categories
          </p>

          <p className="font-[var(--font-heading)] text-sm text-[#d5b477]">
            10 <span className="text-white/35">DISTINGUISHED CATEGORIES</span>
          </p>
        </div>

        {/* CATEGORY GRID */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
          className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
        >
          {categories.map((category) => (
            <motion.article
              key={category.number}
              variants={cardReveal}
              whileHover={{ y: -5 }}
              className="group relative flex min-h-[245px] flex-col overflow-hidden border border-white/[0.09] bg-gradient-to-br from-white/[0.045] to-white/[0.01] p-6 transition-colors duration-500 hover:border-[#c9a96e]/50 sm:min-h-[260px] sm:p-8"
            >
              {/* Hover glow */}
              <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-[#c9a96e]/[0.08] opacity-0 blur-[65px] transition-opacity duration-500 group-hover:opacity-100" />

              <div className="relative flex items-center justify-between">
                <span className="font-[var(--font-heading)] text-[38px] leading-none tracking-[-1px] text-[#c9a96e]/65 transition-colors duration-300 group-hover:text-[#e2c995]">
                  {category.number}
                </span>

                <ArrowUpRight
                  size={20}
                  strokeWidth={1.3}
                  className="text-white/35 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#d5b477]"
                />
              </div>

              <div className="relative mb-6 mt-7 h-px w-full bg-white/10">
                <div className="h-px w-12 bg-[#c9a96e] transition-all duration-500 group-hover:w-24" />
              </div>

              <div className="relative mt-auto">
                <h3 className="max-w-[340px] font-[var(--font-heading)] text-[21px] leading-[1.3] text-white sm:text-[23px]">
                  {category.title}
                </h3>

                <p className="mt-3 max-w-[380px] text-[12px] leading-[1.9] text-white/45 sm:text-[13px]">
                  {category.description}
                </p>
              </div>

              {/* Bottom accent */}
              <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#c9a96e] transition-all duration-500 group-hover:w-full" />
            </motion.article>
          ))}
        </motion.div>

        {/* NOMINATION CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease }}
          className="mt-16 flex flex-col items-center justify-between gap-6 border border-[#c9a96e]/25 bg-gradient-to-r from-[#c9a96e]/[0.08] via-transparent to-[#c9a96e]/[0.04] px-6 py-9 text-center sm:px-10 lg:flex-row lg:text-left"
        >
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[3px] text-[#d5b477]">
              Your Achievement Deserves Recognition
            </p>

            <h3 className="mt-3 font-[var(--font-heading)] text-2xl text-white sm:text-3xl">
              Be Part of the Impact Awards.
            </h3>
          </div>

          <motion.a
            href="#nomination"
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.97 }}
            className="group inline-flex min-h-[52px] shrink-0 items-center gap-5 bg-[#d5b477] px-7 text-[10px] font-bold uppercase tracking-[1.5px] text-[#111] transition-colors hover:bg-[#efd39b]"
          >
            Nominate for an Award
            <ArrowUpRight
              size={17}
              className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
