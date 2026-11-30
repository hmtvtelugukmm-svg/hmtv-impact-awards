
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

export default function About() {
  return (
    <section id="about" className="section bg-[#08090b]">
      <div className="container">
        <div className="grid items-center gap-16 lg:grid-cols-[1fr_0.9fr]">

          {/* About Content */}
          <div>
            <span className="section-label">About The Awards</span>

            <h2 className="section-title mt-6">
              Celebrating Those
              <br />
              Who Make a
              <br />
              <span className="gold-text">Difference.</span>
            </h2>

            <p className="mt-7 text-base leading-8 text-white/65">
              HMTV Impact Awards 2027 is an initiative to recognise
              outstanding individuals, organisations, entrepreneurs
              and institutions whose exceptional achievements and
              contributions are making a meaningful difference in society.
            </p>

            <p className="mt-5 text-sm leading-8 text-white/45">
              The awards celebrate excellence, leadership, innovation,
              dedication and social responsibility across diverse
              fields, while recognising those contributing to the
              development and progress of the district.
            </p>

            <div className="mt-9">
              <div className="gold-divider" />
              <p className="mt-5 font-serif text-xl italic text-[#e2c995]">
                Every achievement has a story. Every story deserves recognition.
              </p>
            </div>
          </div>

          {/* Highlights */}
          <div className="space-y-5">
            {highlights.map((item) => (
              <article
                key={item.number}
                className="premium-card flex gap-6 p-7 sm:p-8"
              >
                <span className="font-serif text-4xl text-[#c9a96e]/55">
                  {item.number}
                </span>

                <div>
                  <h3 className="font-serif text-2xl text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-white/50">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
