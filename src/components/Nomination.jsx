
"use client";

import { useState } from "react";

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

export default function Nomination() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    category: "",
    about: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (form.about.trim().length < 500) {
      setError("Please enter at least 500 characters in Brief About You.");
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
    <section id="nomination" className="section section-gradient">
      <div className="container">
        <div className="grid items-start gap-16 lg:grid-cols-[0.8fr_1.2fr]">

          {/* Left Content */}
          <div className="lg:sticky lg:top-32">
            <span className="section-label">Your Moment of Recognition</span>

            <h2 className="section-title mt-6">
              Let Your Story
              <br />
              <span className="gold-text">Inspire Others.</span>
            </h2>

            <p className="section-description mt-6">
              Have you made a meaningful contribution to society,
              business, education, healthcare or your community?
              Share your achievements and take the first step
              towards recognition.
            </p>

            <div className="mt-10 border-l border-[#c9a96e] pl-6">
              <p className="font-serif text-2xl italic text-[#e2c995]">
                Every achievement deserves to be celebrated.
              </p>
              <p className="mt-3 text-xs tracking-[2px] text-white/40">
                HMTV IMPACT AWARDS 2027
              </p>
            </div>

            <div className="mt-12">
              <p className="text-[10px] font-bold uppercase tracking-[2px] text-[#c9a96e]">
                Nomination Enquiries
              </p>
              <p className="mt-3 text-lg text-white">
                Hmtvtelugukmm@gmail.com
              </p>
            </div>
          </div>

          {/* Registration Form */}
          <div className="border border-[#c9a96e]/25 bg-[#111317] p-6 sm:p-10">
            <div className="mb-9 border-b border-white/10 pb-7">
              <p className="text-[10px] font-bold tracking-[3px] text-[#c9a96e]">
                OFFICIAL REGISTRATION
              </p>
              <h3 className="mt-3 font-serif text-3xl text-white sm:text-4xl">
                Nomination Form
              </h3>
              <p className="mt-3 text-sm text-white/45">
                Please provide accurate information about your achievements.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">

              <div>
                <label className="mb-2 block text-xs tracking-wide text-white/75">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className="form-control"
                  required
                />
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-xs tracking-wide text-white/75">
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
                    className="form-control"
                    required
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs tracking-wide text-white/75">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Enter email address"
                    className="form-control"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-xs tracking-wide text-white/75">
                  Address *
                </label>
                <input
                  type="text"
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                  placeholder="City, District, State"
                  className="form-control"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-xs tracking-wide text-white/75">
                  Select Award Category *
                </label>
                <select
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  className="form-control"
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

              <div>
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <label className="text-xs tracking-wide text-white/75">
                    Brief About You *
                  </label>
                  <span className="text-[10px] text-[#c9a96e]">
                    Minimum 500 characters
                  </span>
                </div>

                <textarea
                  name="about"
                  value={form.about}
                  onChange={handleChange}
                  placeholder="Describe your achievements, contributions, experience and impact..."
                  className="form-control"
                  minLength={500}
                  required
                />

                <div className="mt-2 flex justify-between text-[11px]">
                  <span className="text-white/40">
                    Please provide detailed information.
                  </span>
                  <span
                    className={
                      form.about.trim().length >= 500
                        ? "text-green-400"
                        : "text-[#c9a96e]"
                    }
                  >
                    {form.about.trim().length}/500
                  </span>
                </div>
              </div>

              {error && (
                <p className="border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-300">
                  {error}
                </p>
              )}

              <button type="submit" className="btn-gold w-full">
                Submit Nomination via WhatsApp
                <span aria-hidden="true">↗</span>
              </button>

              <p className="text-center text-[11px] leading-6 text-white/35">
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
