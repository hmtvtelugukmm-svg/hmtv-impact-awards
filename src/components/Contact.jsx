
const contactDetails = [
  {
    number: "01",
    label: "EMAIL",
    value: "Hmtvtelugukmm@gmail.com",
    href: "mailto:Hmtvtelugukmm@gmail.com",
  },
  {
    number: "02",
    label: "WHATSAPP 01",
    value: "+91 97057 99239",
    href: "https://wa.me/919705799239",
  },
  {
    number: "03",
    label: "WHATSAPP 02",
    value: "+91 98789 97296",
    href: "https://wa.me/919878997296",
  },
  {
    number: "04",
    label: "EVENT DATE",
    value: "03 January 2027",
    href: null,
  },
  {
    number: "05",
    label: "VENUE",
    value: "Usha Hari Convention Hall, Khammam",
    href: null,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="section bg-[#08090b]">
      <div className="container">
        <div className="grid items-center gap-14 lg:grid-cols-[1fr_0.9fr]">

          {/* LEFT CONTENT */}
          <div>
            <span className="section-label">Connect With Us</span>

            <h2 className="section-title mt-6">
              Be Part of
              <br />
              Something <span className="gold-text">Meaningful.</span>
            </h2>

            <p className="section-description mt-7">
              For nomination enquiries and event-related information,
              connect with the HMTV Impact Awards team.
              We look forward to hearing from you.
            </p>

            <div className="mt-9">
              <div className="gold-divider" />
              <p className="mt-5 font-serif text-xl italic text-[#e2c995]">
                Honouring Excellence. Inspiring Impact.
              </p>
              <p className="mt-3 text-[10px] tracking-[2px] text-white/40">
                HMTV IMPACT AWARDS 2027
              </p>
            </div>

            <a
              href="mailto:Hmtvtelugukmm@gmail.com"
              className="btn-outline mt-9"
            >
              Send an Enquiry ↗
            </a>
          </div>

          {/* RIGHT CONTENT */}
          <div>
            <div className="mb-6 flex items-end justify-between border-b border-white/10 pb-5">
              <div>
                <p className="text-[10px] font-bold tracking-[3px] text-[#c9a96e]">
                  GET IN TOUCH
                </p>
                <h3 className="mt-2 font-serif text-2xl text-white">
                  Contact Information
                </h3>
              </div>

              <span className="text-[10px] tracking-[2px] text-white/35">
                HMTV / 2027
              </span>
            </div>

            <div className="space-y-4">
              {contactDetails.map((item) => (
                <article
                  key={item.number}
                  className="premium-card flex items-center gap-5 p-5 sm:gap-7 sm:p-6"
                >
                  <span className="shrink-0 font-serif text-3xl text-[#c9a96e]/60">
                    {item.number}
                  </span>

                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-bold tracking-[2px] text-[#c9a96e]">
                      {item.label}
                    </p>

                    {item.href ? (
                      <a
                        href={item.href}
                        target={
                          item.href.startsWith("https")
                            ? "_blank"
                            : undefined
                        }
                        rel={
                          item.href.startsWith("https")
                            ? "noopener noreferrer"
                            : undefined
                        }
                        className="mt-2 block break-words text-sm leading-6 text-white transition hover:text-[#d8bb83] sm:text-base"
                      >
                        {item.value} ↗
                      </a>
                    ) : (
                      <p className="mt-2 break-words text-sm leading-6 text-white sm:text-base">
                        {item.value}
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </div>

            <p className="mt-5 text-right text-[9px] tracking-[3px] text-white/30">
              EXCELLENCE · LEADERSHIP · IMPACT
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
