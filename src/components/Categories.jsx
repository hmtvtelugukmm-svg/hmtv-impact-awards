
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

export default function Categories() {
  return (
    <section id="categories" className="section section-dark">
      <div className="container">

        <div className="flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
          <div>
            <span className="section-label">The Award Categories</span>

            <h2 className="section-title mt-6">
              Celebrating Excellence
              <br />
              Across <span className="gold-text">Every Field.</span>
            </h2>
          </div>

          <p className="section-description lg:max-w-[390px]">
            Ten distinguished categories recognising exceptional
            achievements, leadership, innovation and contributions
            towards society.
          </p>
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {categories.map((category) => (
            <article
              key={category.number}
              className="premium-card group flex min-h-[245px] flex-col p-6"
            >
              <div className="flex items-center justify-between">
                <span className="font-serif text-4xl text-[#c9a96e]/45 transition group-hover:text-[#c9a96e]">
                  {category.number}
                </span>

                <span className="text-xl text-[#c9a96e] transition group-hover:translate-x-1 group-hover:-translate-y-1">
                  ↗
                </span>
              </div>

              <div className="gold-divider my-6" />

              <h3 className="font-serif text-xl leading-snug text-white">
                {category.title}
              </h3>

              <p className="mt-4 text-xs leading-6 text-white/50">
                {category.description}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-14 text-center">
          <a href="#nomination" className="btn-gold">
            Nominate for an Award ↗
          </a>
        </div>

      </div>
    </section>
  );
}
