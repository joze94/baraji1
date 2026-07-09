import { Link } from "react-router-dom";
import Header from "../components/Header";

const values = [
  {
    title: "Practical drawings",
    description:
      "We prepare plans and designs that are useful on site, not just attractive on paper. Builders, clients, and authorities can read them clearly.",
  },
  {
    title: "Connected services",
    description:
      "Interior design, house plans, land survey, and full building construction are run by one team. Decisions stay aligned from the first sketch to the finished building.",
  },
  {
    title: "Clear communication",
    description:
      "We explain drawings, options, and steps in plain language so every client can follow the project without confusion.",
  },
  {
    title: "Built for the client",
    description:
      "Homes, rentals, renovations, and commercial interiors are all designed around how the space will actually be used day to day.",
  },
];

const team = [
  {
    role: "Design direction",
    description:
      "Interior concepts, finishes, and layouts that match your style, budget, and how the space will be used.",
  },
  {
    role: "Technical drawings",
    description:
      "Floor plans, elevations, and construction drawings prepared with the detail your builder and local authority expect.",
  },
  {
    role: "Site survey",
    description:
      "Boundary confirmation, levels, and measurements to give every drawing a reliable starting point.",
  },
  {
    role: "Building construction",
    description:
      "Full construction work, from foundations and structure to finishes and handover, managed by the Baraji team.",
  },
];

const stats = [
  { value: "10+", label: "Years experience" },
  { value: "200+", label: "Projects delivered" },
  { value: "4", label: "Core services" },
  { value: "100%", label: "Client focused" },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#f5f0e8] text-[#211a14]">
      <section className="relative min-h-[80vh] overflow-hidden bg-[#18130f] text-white">
        <img
          src="https://images.pexels.com/photos/8482821/pexels-photo-8482821.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=1800"
          alt="Baraji Construction team reviewing building plans on site"
          className="hero-image absolute inset-0 h-full w-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#120d09]/95 via-[#120d09]/72 to-[#120d09]/18" />

        <Header />

        <div className="relative z-10 mx-auto flex min-h-[calc(80vh-88px)] w-full max-w-7xl items-center px-6 pb-16 pt-10 lg:px-10">
          <div className="max-w-3xl">
            <p className="reveal text-sm font-semibold uppercase tracking-[0.5em] text-[#f5c15c]">
              About Baraji Construction Company
            </p>
            <h1 className="reveal mt-8 text-5xl font-black uppercase leading-[0.9] tracking-[-0.08em] text-white sm:text-7xl lg:text-8xl">
              Building confidence through clear drawings and honest work.
            </h1>
            <p className="reveal mt-8 max-w-xl text-lg leading-8 text-white/82 sm:text-xl">
              We are a small, focused team that supports clients with interior design, house plans, land survey, and full building construction, all working toward the same finished project.
            </p>
          </div>
        </div>
      </section>

      <section className="px-6 py-24 lg:px-10 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div className="overflow-hidden">
            <img
              src="https://images.pexels.com/photos/7937754/pexels-photo-7937754.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200"
              alt="Architect reviewing house plans in front of a modern building"
              className="work-image h-[600px] w-full object-cover"
            />
          </div>
          <div>
            <p className="section-kicker">Our story</p>
            <h2 className="mt-5 text-4xl font-black uppercase leading-none tracking-[-0.06em] sm:text-6xl">
              From the first sketch to the final site visit.
            </h2>
            <div className="mt-7 space-y-5 text-lg leading-8 text-[#5f5349]">
              <p>
                Baraji Construction Company was built around a simple idea: clients deserve drawings and designs that are honest, readable, and ready to build from. Too many projects start with beautiful sketches that fall apart on site because the survey, the plan, and the interior were never properly connected.
              </p>
              <p>
                We bring the design, drawings, survey, and construction under one roof. The interior concept, the house plan, the land survey, and the actual building work are prepared in the same workflow, which means the dimensions on your plan match the measurements on your site, the finishes in your interior match the structure that supports them, and the construction matches the drawings your team approved.
              </p>
              <p>
                Whether you are building a family home, planning a rental unit, renovating an existing space, or preparing a commercial interior, we help you make confident decisions and deliver a finished building you can rely on.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#211a14] px-6 py-24 text-white lg:px-10 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="section-kicker text-[#f5c15c]">Our values</p>
            <h2 className="mt-5 text-4xl font-black uppercase leading-none tracking-[-0.06em] sm:text-6xl">
              How we approach every project.
            </h2>
          </div>
          <div className="mt-16 grid gap-8 md:grid-cols-2">
            {values.map((value, index) => (
              <article
                key={value.title}
                className="border-t border-white/15 pt-8"
              >
                <span className="text-sm font-bold uppercase tracking-[0.3em] text-[#f5c15c]">
                  0{index + 1}
                </span>
                <h3 className="mt-4 text-3xl font-black uppercase leading-tight tracking-[-0.04em]">
                  {value.title}
                </h3>
                <p className="mt-4 text-lg leading-8 text-white/72">{value.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-24 lg:px-10 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <p className="section-kicker">What we do</p>
              <h2 className="mt-5 text-4xl font-black uppercase leading-none tracking-[-0.06em] sm:text-6xl">
                Four services, one team.
              </h2>
              <p className="mt-7 text-lg leading-8 text-[#5f5349]">
                Our work is divided into four connected areas. Each one supports the others, so your project stays consistent from the first conversation to the final handover.
              </p>
              <Link
                to="/services"
                className="mt-8 inline-flex items-center gap-3 bg-[#211a14] px-7 py-4 text-sm font-bold uppercase tracking-[0.22em] text-white transition hover:bg-[#9a6b2f]"
              >
                See full services
                <span>-&gt;</span>
              </Link>
            </div>
            <div className="space-y-8">
              {team.map((item) => (
                <article
                  key={item.role}
                  className="border-l-2 border-[#211a14] bg-white p-8 shadow-sm"
                >
                  <h3 className="text-2xl font-black uppercase tracking-[-0.04em] text-[#211a14]">
                    {item.role}
                  </h3>
                  <p className="mt-3 text-base leading-7 text-[#5f5349]">{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#e6dccd] px-6 py-20 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="border-t-2 border-[#211a14] pt-5">
                <p className="text-5xl font-black uppercase tracking-[-0.04em] text-[#211a14] sm:text-6xl">
                  {stat.value}
                </p>
                <p className="mt-3 text-sm font-semibold uppercase tracking-[0.18em] text-[#5f5349]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#211a14] px-6 py-24 text-white lg:px-10 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="section-kicker text-[#f5c15c]">Talk to the team</p>
            <h2 className="mt-5 text-4xl font-black uppercase leading-none tracking-[-0.06em] sm:text-6xl">
              Let’s plan your project together.
            </h2>
            <p className="mt-7 max-w-xl text-lg leading-8 text-white/72">
              Tell us about your plot, your style, and your timeline. The Baraji team will respond with clear next steps and a simple way forward.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-3 bg-[#f5c15c] px-7 py-4 text-sm font-bold uppercase tracking-[0.22em] text-[#211a14] transition hover:bg-white"
              >
                Contact Baraji
                <span>-&gt;</span>
              </Link>
              <a
                href="https://wa.me/256761411120"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-3 bg-[#25D366] px-7 py-4 text-sm font-bold uppercase tracking-[0.22em] text-white transition hover:bg-emerald-600"
              >
                WhatsApp +256 761 411 120
              </a>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="border-t-2 border-[#f5c15c] pt-5">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#f5c15c]">Call</p>
              <a
                href="tel:+256761411120"
                className="mt-3 block text-3xl font-black uppercase tracking-[-0.04em] text-white transition hover:text-[#f5c15c]"
              >
                +256 761 411 120
              </a>
            </div>
            <div className="border-t-2 border-[#f5c15c] pt-5">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#f5c15c]">Email</p>
              <a
                href="mailto:jozekatalikawe@gmail.com"
                className="mt-3 block text-3xl font-black uppercase tracking-[-0.04em] text-white transition hover:text-[#f5c15c]"
              >
                Baraji Construction
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
