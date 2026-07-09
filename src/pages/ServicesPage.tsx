import { Link } from "react-router-dom";
import Header from "../components/Header";
import ContactForm from "../components/ContactForm";

const services = [
  {
    id: "interior",
    number: "01",
    title: "Interior design",
    summary:
      "Comfortable room layouts, finishes, lighting direction, furniture planning, and site-ready specifications for homes, rentals, and commercial interiors.",
    image:
      "https://images.pexels.com/photos/7937369/pexels-photo-7937369.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
    alt: "Architects reviewing interior design drawings inside a house",
    bullets: [
      "Room layouts and space planning",
      "Material and finish selection",
      "Lighting and furniture direction",
      "Cabinetry, joinery, and detail design",
      "3D visuals and sample boards",
      "Site-ready specifications for builders",
    ],
  },
  {
    id: "house-plans",
    number: "02",
    title: "House plans",
    summary:
      "Practical floor plans, elevations, construction drawings, and planning support for residential and small commercial projects.",
    image:
      "https://images.pexels.com/photos/4792507/pexels-photo-4792507.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
    alt: "Architectural house plan with pen and glasses on a wooden table",
    bullets: [
      "Floor plans and room arrangements",
      "Elevations and exterior design",
      "Roof plans and section drawings",
      "Construction and detail drawings",
      "Planning and approval support",
      "Revisions during the build",
    ],
  },
  {
    id: "land-survey",
    number: "03",
    title: "Land survey",
    summary:
      "Boundary checks, site measurements, plot planning, and survey information that give every project a reliable starting point.",
    image:
      "https://images.pexels.com/photos/30379883/pexels-photo-30379883.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
    alt: "Construction worker using survey equipment outdoors",
    bullets: [
      "Boundary and plot identification",
      "Site levels and contour checks",
      "Setting out for foundations",
      "Plot planning and orientation",
      "Survey reports for approvals",
      "Coordination with house plans",
    ],
  },
  {
    id: "building-construction",
    number: "04",
    title: "Building construction",
    summary:
      "Full construction of homes, rentals, renovations, and small commercial buildings, managed by the same team that draws the plans.",
    image:
      "https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
    alt: "Baraji Construction crew building a residential structure",
    bullets: [
      "Foundations and substructure",
      "Walls, columns, and roof structure",
      "Finishes, fixtures, and joinery",
      "Plumbing and electrical coordination",
      "Project management and supervision",
      "Handover and post-build support",
    ],
  },
];

const process = [
  {
    step: "01",
    title: "Consultation",
    description: "We discuss your site, needs, budget, and preferred style to define the brief.",
  },
  {
    step: "02",
    title: "Survey and brief",
    description: "We measure the site, confirm boundaries, and collect the information needed to design.",
  },
  {
    step: "03",
    title: "Design and drawings",
    description: "We prepare interior concepts, floor plans, and construction drawings for your review.",
  },
  {
    step: "04",
    title: "Refine and approve",
    description: "We adjust the drawings based on your feedback and prepare the final set for construction.",
  },
  {
    step: "05",
    title: "Site support",
    description: "We stay involved during construction to answer questions and keep the work aligned with the drawings.",
  },
];

const projectTypes = [
  "New home construction",
  "Rental units",
  "Renovations and extensions",
  "Commercial interiors",
  "Plot planning",
  "Approval drawings",
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-[#f5f0e8] text-[#211a14]">
      <section className="relative min-h-[80vh] overflow-hidden bg-[#18130f] text-white">
        <img
          src="https://images.pexels.com/photos/9617369/pexels-photo-9617369.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=1800"
          alt="Architect working on blueprints at a desk"
          className="hero-image absolute inset-0 h-full w-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#120d09]/95 via-[#120d09]/66 to-[#120d09]/12" />

        <Header />

        <div className="relative z-10 mx-auto flex min-h-[calc(80vh-88px)] w-full max-w-7xl items-center px-6 pb-16 pt-10 lg:px-10">
          <div className="max-w-3xl">
            <p className="reveal text-sm font-semibold uppercase tracking-[0.5em] text-[#f5c15c]">
              Services
            </p>
            <h1 className="reveal mt-8 text-5xl font-black uppercase leading-[0.9] tracking-[-0.08em] text-white sm:text-7xl lg:text-8xl">
              Design, draw, survey, and build.
            </h1>
            <p className="reveal mt-8 max-w-xl text-lg leading-8 text-white/82 sm:text-xl">
              Four connected services that cover your project from the first sketch all the way to a finished building on site.
            </p>
          </div>
        </div>
      </section>

      <section className="px-6 py-24 lg:px-10 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="section-kicker">Service overview</p>
            <h2 className="mt-5 text-4xl font-black uppercase leading-none tracking-[-0.06em] sm:text-6xl">
              Choose a service or combine them.
            </h2>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-[#5f5349]">
              You can request any of these services on their own, or ask Baraji to handle the full package so the survey, plans, and interior design are coordinated from the start.
            </p>
          </div>

          <div className="mt-16 space-y-24">
            {services.map((service, index) => (
              <article
                key={service.id}
                id={service.id}
                className={`grid gap-10 lg:grid-cols-2 lg:items-center ${
                  index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                <div className="overflow-hidden bg-[#211a14]">
                  <img
                    src={service.image}
                    alt={service.alt}
                    className="work-image h-[460px] w-full object-cover"
                  />
                </div>
                <div>
                  <span className="text-sm font-bold uppercase tracking-[0.3em] text-[#9a6b2f]">
                    {service.number}
                  </span>
                  <h3 className="mt-4 text-4xl font-black uppercase leading-none tracking-[-0.06em] sm:text-6xl">
                    {service.title}
                  </h3>
                  <p className="mt-6 text-lg leading-8 text-[#5f5349]">{service.summary}</p>
                  <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                    {service.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-3 border-t border-[#211a14]/15 pt-3 text-base leading-7 text-[#211a14]"
                      >
                        <span className="mt-1 inline-block h-2 w-2 flex-shrink-0 bg-[#9a6b2f]" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#211a14] px-6 py-24 text-white lg:px-10 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <p className="section-kicker text-[#f5c15c]">How a project runs</p>
              <h2 className="mt-5 text-4xl font-black uppercase leading-none tracking-[-0.06em] sm:text-6xl">
                Five clear steps from brief to build.
              </h2>
              <p className="mt-7 text-lg leading-8 text-white/72">
                Our process keeps decisions simple, drawings accurate, and construction moving with fewer surprises.
              </p>
            </div>
            <ol className="space-y-7">
              {process.map((item) => (
                <li
                  key={item.step}
                  className="grid grid-cols-[auto_1fr] gap-6 border-t border-white/15 pt-6"
                >
                  <span className="text-3xl font-black uppercase tracking-[-0.04em] text-[#f5c15c] sm:text-4xl">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="text-2xl font-black uppercase tracking-[-0.04em]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-base leading-7 text-white/72">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="px-6 py-24 lg:px-10 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="section-kicker">Project types</p>
            <h2 className="mt-5 text-4xl font-black uppercase leading-none tracking-[-0.06em] sm:text-6xl">
              Work we regularly support.
            </h2>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {projectTypes.map((type) => (
              <div
                key={type}
                className="border-t-2 border-[#211a14] bg-[#e6dccd] p-6 text-2xl font-black uppercase tracking-[-0.04em] text-[#211a14]"
              >
                {type}
              </div>
            ))}
          </div>
          <div className="mt-12 flex flex-col gap-4 sm:flex-row">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-3 bg-[#f5c15c] px-7 py-4 text-sm font-bold uppercase tracking-[0.22em] text-[#211a14] transition hover:bg-white"
            >
              Request a quote
              <span>-&gt;</span>
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center justify-center gap-3 border border-[#211a14]/30 px-7 py-4 text-sm font-bold uppercase tracking-[0.22em] text-[#211a14] transition hover:border-[#211a14] hover:bg-[#211a14] hover:text-white"
            >
              About Baraji
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#e6dccd] px-6 py-20 lg:px-10 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div>
            <p className="section-kicker">Ready to start?</p>
            <h2 className="mt-5 text-4xl font-black uppercase leading-none tracking-[-0.06em] sm:text-5xl">
              Send a quick message to the Baraji team.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-[#5f5349]">
              Share a few details about your project. We will reply with the next step and a clear path forward.
            </p>
            <Link
              to="/contact"
              className="mt-8 inline-flex items-center gap-3 bg-[#211a14] px-7 py-4 text-sm font-bold uppercase tracking-[0.22em] text-white transition hover:bg-[#9a6b2f]"
            >
              Open full contact page
              <span>-&gt;</span>
            </Link>
          </div>
          <div className="bg-white p-2 shadow-sm">
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  );
}
