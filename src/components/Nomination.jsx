
"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Mail,
  CalendarDays,
  MapPin,
  Award,
} from "lucide-react";

const categories = [
  "Business & Entrepreneurship",
  "Healthcare & Medical",
  "Education Award",
  "Social Service & NGO",
  "Industry & Manufacturing",
  "Retail & Service Sector",
  "Women & Youth Inspiring",
  "Public Service & Leadership",
  "Environment & Innovation",
  "Special Honours",
];

const initialForm = {
  name: "",
  phone: "",
  email: "",
  address: "",
  category: "",
  about: "",
};

const inputClass =
  "form-control w-full rounded-none border border-white/15 bg-[#0b0d10] px-4 py-4 text-sm text-white outline-none transition duration-300 placeholder:text-white/30 focus:border-[#d5b477] focus:ring-1 focus:ring-[#d5b477]/20";

const labelClass =
  "mb-2.5 block text-[11px] font-semibold uppercase tracking-[1.3px] text-white/65";

export default function Nomination() {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    if (error) setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (form.about.trim().length < 500) {
      setError(
        "Please enter at least 500 characters in Brief About You."
      );
      return;
    }

    const message = `
HMTV IMPACT AWARDS 2027 - NOMINATION

Name: ${form.name}
Phone: ${form.phone}
Email: ${form.email}
Address: ${form.address}
Award Category: ${form.category}

Brief About You:
${form.about}

I would like to submit my nomination for HMTV Impact Awards 2027.
    `;

    const whatsappURL = `https://wa.me/919705799239?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="nomination"
      className="relative overflow-hidden bg-[#090a0c] py-20 sm:py-24 lg:py-32"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#d5b477]/[0.045] blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#d5b477]/[0.04] blur-[120px]" />

      <div className="relative mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-12">
        <div className="grid items-start gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">

          {/* LEFT CONTENT */}
          <div className="lg:sticky lg:top-28">
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-9 bg-[#d5b477]" />
              <span className="text-[10px] font-bold uppercase tracking-[3px] text-[#d5b477]">
                Your Moment of Recognition
              </span>
            </div>

            <h2 className="font-[var(--font-heading)] text-[clamp(42px,5vw,64px)] font-normal leading-[1.08] tracking-[-1.5px] text-[#f5f2eb]">
              Let Your Story
              <br />
              <span className="text-[#d5b477]">
                Inspire Others.
              </span>
            </h2>

            <p className="mt-7 max-w-[440px] text-[14px] leading-[2] text-white/55 sm:text-[15px]">
              Have you made a meaningful contribution to society,
              business, education, healthcare or your community?
              Share your achievements and take the first step
              towards recognition.
            </p>

            {/* Quote */}
            <div className="mt-10 border-l border-[#d5b477] py-2 pl-6">
              <p className="font-[var(--font-heading)] text-xl italic leading-relaxed text-[#e2c995] sm:text-2xl">
                Every achievement deserves to be celebrated.
              </p>

              <p className="mt-4 text-[9px] font-semibold tracking-[2.5px] text-white/35">
                HMTV IMPACT AWARDS 2027
              </p>
            </div>

            {/* Event details */}
            <div className="mt-12 space-y-6 border-t border-white/10 pt-8">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#d5b477]/30 text-[#d5b477]">
                  <Mail size={18} strokeWidth={1.5} />
                </div>

                <div>
                  <p className="text-[9px] font-bold uppercase tracking-[2px] text-[#d5b477]">
                    Nomination Enquiries
                  </p>
                  <a
                    href="mailto:Hmtvtelugukmm@gmail.com"
                    className="mt-2 block break-all text-sm text-white transition hover:text-[#d5b477]"
                  >
                    Hmtvtelugukmm@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#d5b477]/30 text-[#d5b477]">
                  <CalendarDays size={18} strokeWidth={1.5} />
                </div>

                <div>
                  <p className="text-[9px] font-bold uppercase tracking-[2px] text-[#d5b477]">
                    Award Ceremony
                  </p>
                  <p className="mt-2 text-sm text-white">
                    03 January 2027
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#d5b477]/30 text-[#d5b477]">
                  <MapPin size={18} strokeWidth={1.5} />
                </div>

                <div>
                  <p className="text-[9px] font-bold uppercase tracking-[2px] text-[#d5b477]">
                    Event Venue
                  </p>
                  <p className="mt-2 text-sm leading-6 text-white">
                    Usha Hari Convention Hall, Khammam
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT REGISTRATION FORM */}
          <div className="relative border border-[#d5b477]/25 bg-[#111317] p-5 shadow-[0_20px_80px_rgba(0,0,0,0.25)] sm:p-8 lg:p-10">
            {/* Form top accent */}
            <div className="absolute left-0 top-0 h-[2px] w-24 bg-[#d5b477]" />

            <div className="mb-8 border-b border-white/10 pb-7">
              <div className="flex items-center gap-3">
                <Award size={16} className="text-[#d5b477]" />
                <p className="text-[9px] font-bold uppercase tracking-[3px] text-[#d5b477]">
                  Official Registration
                </p>
              </div>

              <h3 className="mt-4 font-[var(--font-heading)] text-3xl font-normal text-white sm:text-4xl">
                Nomination Form
              </h3>

              <p className="mt-3 text-sm leading-6 text-white/45">
                Please provide accurate information about your achievements.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">

              {/* Full Name */}
              <div>
                <label className={labelClass}>
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className={inputClass}
                  autoComplete="name"
                  required
                />
              </div>

              {/* Phone and Email */}
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="Enter phone number"
                    pattern="[0-9+\-\s]{10,15}"
                    title="Enter a valid phone number"
                    autoComplete="tel"
                    className={inputClass}
                    required
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Enter email address"
                    autoComplete="email"
                    className={inputClass}
                    required
                  />
                </div>
              </div>

              {/* Address */}
              <div>
                <label className={labelClass}>
                  Address *
                </label>
                <input
                  type="text"
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                  placeholder="City, District, State"
                  autoComplete="street-address"
                  className={inputClass}
                  required
                />
              </div>

              {/* Category */}
              <div>
                <label className={labelClass}>
                  Select Award Category *
                </label>

                <select
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  className={`${inputClass} cursor-pointer`}
                  required
                >
                  <option value="" disabled>
                    Choose your award category
                  </option>

                  {categories.map((category) => (
                    <option
                      key={category}
                      value={category}
                      className="bg-[#111317] text-white"
                    >
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              {/* About */}
              <div>
                <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                  <label className={labelClass.replace("mb-2.5 ", "")}>
                    Brief About You *
                  </label>

                  <span className="text-[10px] font-medium text-[#d5b477]">
                    Minimum 500 characters
                  </span>
                </div>

                <textarea
                  name="about"
                  value={form.about}
                  onChange={handleChange}
                  placeholder="Describe your achievements, contributions, experience and impact..."
                  className={`${inputClass} min-h-[180px] resize-y leading-7`}
                  minLength={500}
                  required
                />

                <div className="mt-2 flex items-center justify-between gap-3 text-[10px]">
                  <span className="text-white/35">
                    Please provide detailed information.
                  </span>

                  <span
                    className={
                      form.about.trim().length >= 500
                        ? "font-semibold text-green-400"
                        : "text-[#d5b477]"
                    }
                  >
                    {form.about.trim().length} / 500
                  </span>
                </div>
              </div>

              {/* Error */}
              {error && (
                <p
                  role="alert"
                  className="border border-red-500/30 bg-red-500/10 p-4 text-sm leading-6 text-red-300"
                >
                  {error}
                </p>
              )}

              {/* Submit */}
              <button
                type="submit"
                className="group flex min-h-[56px] w-full items-center justify-center gap-3 bg-[#d5b477] px-6 text-[11px] font-bold uppercase tracking-[1.5px] text-[#111] transition duration-300 hover:bg-[#efd39b]"
              >
                Submit Nomination via WhatsApp

                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </button>

              <p className="text-center text-[10px] leading-6 text-white/35">
                By submitting, you agree to share the above details
                with the HMTV Impact Awards team for nomination review.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
