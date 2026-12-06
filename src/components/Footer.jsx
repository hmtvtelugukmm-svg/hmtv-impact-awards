
import Image from "next/image";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "About the Awards", href: "#about" },
  { label: "Award Categories", href: "#categories" },
  { label: "Submit Nomination", href: "#nomination" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-[#c9a96e]/20 bg-[#050608]">
      <div className="container grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr]">

        {/* Brand */}
        <div>
          <a href="#home" className="inline-flex items-center gap-4">
            <div className="relative h-[76px] w-[65px] shrink-0">
              <Image
                src="/impact-award-trophy.png"
                alt="HMTV Impact Awards 2027 Trophy"
                fill
                sizes="65px"
                className="object-contain"
              />
            </div>

            <div>
              <p className="font-[var(--font-heading)] text-2xl tracking-[1px] text-white">
                HMTV
              </p>
              <p className="mt-1 text-[9px] tracking-[3px] text-[#c9a96e]">
                IMPACT AWARDS 2027
              </p>
            </div>
          </a>

          <p className="mt-7 max-w-sm text-sm leading-8 text-white/45">
            Recognising excellence, celebrating achievements and
            honouring the individuals and organisations creating
            a meaningful impact in society.
          </p>

          <p className="mt-6 text-xs tracking-[2px] text-[#c9a96e]">
            HONOURING EXCELLENCE | INSPIRING IMPACT
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-7 text-xs font-bold tracking-[2px] text-[#c9a96e]">
            QUICK LINKS
          </h3>

          <div className="flex flex-col gap-4">
            {quickLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="w-fit text-sm text-white/55 transition hover:translate-x-1 hover:text-[#d8bb83]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        {/* Event Details */}
        <div>
          <h3 className="mb-7 text-xs font-bold tracking-[2px] text-[#c9a96e]">
            EVENT INFORMATION
          </h3>

          <div className="space-y-6">
            <div>
              <p className="text-[10px] tracking-[2px] text-white/35">
                DATE
              </p>
              <p className="mt-2 text-sm text-white">
                03 January 2027
              </p>
            </div>

            <div>
              <p className="text-[10px] tracking-[2px] text-white/35">
                VENUE
              </p>
              <p className="mt-2 text-sm leading-7 text-white">
                Usha Hari Convention Hall,
                <br />
                Khammam
              </p>
            </div>

            <div>
              <p className="text-[10px] tracking-[2px] text-white/35">
                NOMINATION EMAIL
              </p>
              <a
                href="mailto:Hmtvtelugukmm@gmail.com"
                className="mt-2 block break-all text-sm text-white transition hover:text-[#c9a96e]"
              >
                Hmtvtelugukmm@gmail.com
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container flex flex-col items-center justify-between gap-4 py-6 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-white/35">
            © 2027 HMTV Impact Awards. All Rights Reserved.
          </p>

          <p className="text-xs text-white/35">
            In Association With{" "}
            <span className="text-[#c9a96e]">The Hans India</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
