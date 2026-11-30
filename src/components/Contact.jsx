
const contactDetails = [
  {
    number: "01",
    label: "EMAIL",
    value: "Hmtvtelugukmm@gmail.com",
    href: "mailto:Hmtvtelugukmm@gmail.com",
  },
  {
    number: "02",
    label: "WHATSAPP",
    value: "+91 97057 99239",
    href: "https://wa.me/919705799239",
  },
  {
    number: "03",
    label: "EVENT DATE",
    value: "03 January 2027",
    href: null,
  },
  {
    number: "04",
    label: "VENUE",
    value: "Usha Hari Convention Hall, Khammam",
    href: null,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="section bg-[#08090b]">
      <div className="container">
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr]">

          <div>
            <span className="section-label">Connect With Us</span>

            <h2 className="section-title mt-6">
              Be Part of
              <br />
              Something <span className="gold-text">Meaningful.</span>
            </h2>

            <p className="section-description mt-6">
              For nomination enquiries and event-related information,
              connect with the HMTV Impact Awards team.
              We look forward to hearing from you.
            </p>

            <a
              href="mailto:Hmtvtelugukmm@gmail.com"
              className="btn-outline mt-9"
            >
              Send an Enquiry ↗
            </a>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {contactDetails.map((item) => (
              <div
                key={item.number}
                className="premium-card flex min-h-[175px] flex-col justify-between p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs tracking-[2px] text-[#c9a96e]">
                    {item.label}
                  </span>
                  <span className="font-serif text-xl text-[#c9a96e]/40">
                    {item.number}
                  </span>
                </div>

                {item.href ? (
                  <a
                    href={item.href}
                    target={item.href.startsWith("https") ? "_blank" : undefined}
                    rel={
                      item.href.startsWith("https")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="mt-6 break-words text-base leading-7 text-white transition hover:text-[#d8bb83]"
                  >
                    {item.value} ↗
                  </a>
                ) : (
                  <p className="mt-6 text-base leading-7 text-white">
                    {item.value}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 border-t border-white/10 pt-10 text-center">
          <p className="font-serif text-2xl italic text-[#e2c995] sm:text-3xl">
            Honouring Excellence. Inspiring Impact.
          </p>
          <p className="mt-4 text-[10px] tracking-[3px] text-white/40">
            HMTV IMPACT AWARDS 2027
          </p>
        </div>
      </div>
    </section>
  );
}
