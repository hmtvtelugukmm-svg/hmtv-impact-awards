
const steps = [
  {
    number: "01",
    title: "Nomination",
    description:
      "Individuals and organisations are nominated based on their achievements and contributions.",
  },
  {
    number: "02",
    title: "Verification",
    description:
      "Submitted details and achievements are carefully reviewed and verified.",
  },
  {
    number: "03",
    title: "Jury Evaluation",
    description:
      "An expert jury evaluates nominations based on merit, impact and excellence.",
  },
  {
    number: "04",
    title: "Final Selection",
    description:
      "Outstanding nominees are shortlisted through a comprehensive evaluation process.",
  },
  {
    number: "05",
    title: "Grand Ceremony",
    description:
      "Selected achievers are recognised and honoured at the HMTV Impact Awards 2027.",
  },
];

export default function SelectionProcess() {
  return (
    <section id="selection" className="section section-dark">
      <div className="container">
        <div className="text-center">
          <span className="section-label">The Journey to Recognition</span>

          <h2 className="section-title mt-6">
            A Journey of <span className="gold-text">Excellence</span>
          </h2>

          <p className="section-description mx-auto mt-5">
            Every honour begins with a meaningful contribution.
            Our selection process ensures that excellence receives
            the recognition it deserves.
          </p>
        </div>

        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
          {steps.map((step) => (
            <article
              key={step.number}
              className="premium-card group relative min-h-[255px] p-7"
            >
              <span className="font-serif text-5xl font-normal text-[#c9a96e]/30 transition group-hover:text-[#c9a96e]">
                {step.number}
              </span>

              <div className="gold-divider my-6" />

              <h3 className="font-serif text-2xl text-white">
                {step.title}
              </h3>

              <p className="mt-4 text-sm leading-7 text-white/55">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
