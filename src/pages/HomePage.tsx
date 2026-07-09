import { Link } from "react-router-dom";
import Header from "../components/Header";

const projectTypes = [
  "New home construction",
  "Rental units",
  "Renovations and extensions",
  "Commercial interiors",
];

const photoFeatures = [
  {
    title: "Survey work",
    description: "Site measurement and level checks before foundations and boundary decisions.",
    image:
      "https://images.pexels.com/photos/30379883/pexels-photo-30379883.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
    alt: "Construction worker using survey equipment outdoors",
  },
  {
    title: "House plan drafting",
    description: "Floor plan drawings prepared for room flow, approvals, and construction guidance.",
    image:
      "https://images.pexels.com/photos/4792507/pexels-photo-4792507.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
    alt: "Architectural house plan on a table with pen and glasses",
  },
  {
    title: "Blueprint details",
    description: "Clear technical drawings that help builders understand dimensions and layout.",
    image:
      "https://images.pexels.com/photos/4458203/pexels-photo-4458203.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
    alt: "Close-up of detailed architectural blueprint drawings",
  },
];

const servicesPreview = [
  {
    title: "Interior design",
    description:
      "Comfortable room layouts, finishes, lighting direction, furniture planning, and site-ready specifications.",
  },
  {
    title: "House plans",
    description:
      "Practical floor plans, elevations, construction drawings, and planning support for homes and rentals.",
  },
  {
    title: "Land survey",
    description:
      "Boundary checks, site measurements, plot planning, and survey information to guide confident building decisions.",
  },
  {
    title: "Building construction",
    description:
      "Full construction of homes, rentals, and renovations managed by the same team that draws the plans, from foundations to handover.",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#f5f0e8] text-[#211a14]">
      <section className="relative min-h-screen overflow-hidden bg-[#18130f] text-white">
        <img
          src="https://images.pexels.com/photos/8482646/pexels-photo-8482646.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=1800"
          alt="Architect reviewing construction floor plans on site"
          className="hero-image absolute inset-0 h-full w-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#120d09]/95 via-[#120d09]/66 to-[#120d09]/12" />

        <Header />

        <div
          id="top"
          className="relative z-10 mx-auto flex min-h-[calc(100vh-88px)] w-full max-w-7xl items-center px-6 pb-16 pt-10 lg:px-10"
        >
          <div className="max-w-3xl">
            <p className="reveal text-sm font-semibold uppercase tracking-[0.5em] text-[#f5c15c]">
              Baraji Construction Company
            </p>
            <h1 className="reveal mt-8 text-5xl font-black uppercase leading-[0.88] tracking-[-0.08em] text-white sm:text-7xl lg:text-8xl">
              Design it. Plan it. Build with confidence.
            </h1>
            <p className="reveal mt-8 max-w-xl text-lg leading-8 text-white/82 sm:text-xl">
              Interior design, house plans, land survey, and full building construction from the same trusted team, so your project moves from sketch to finished building with confidence.
            </p>
            <div className="reveal mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                to="/services"
                className="group inline-flex items-center justify-center bg-[#f5c15c] px-7 py-4 text-sm font-bold uppercase tracking-[0.22em] text-[#211a14] transition hover:bg-white"
              >
                Start a project
                <span className="ml-3 transition group-hover:translate-x-1">-&gt;</span>
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center justify-center border border-white/50 px-7 py-4 text-sm font-bold uppercase tracking-[0.22em] text-white transition hover:border-[#f5c15c] hover:text-[#f5c15c]"
              >
                About us
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#211a14] px-6 py-24 text-white lg:px-10 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="section-kicker text-[#f5c15c]">Designed around your plot</p>
            <h2 className="mt-5 text-4xl font-black uppercase leading-none tracking-[-0.06em] sm:text-6xl">
              Spaces that look good and work hard.
            </h2>
            <p className="mt-7 max-w-xl text-lg leading-8 text-white/72">
              Baraji connects the creative decisions with the technical ones, so interiors, plans, and survey information support the same construction goal.
            </p>
            <Link
              to="/services"
              className="mt-8 inline-flex items-center gap-3 border-b-2 border-[#f5c15c] pb-1 text-sm font-bold uppercase tracking-[0.22em] text-[#f5c15c] transition hover:border-white hover:text-white"
            >
              Explore our services
              <span>-&gt;</span>
            </Link>
          </div>
          <div className="overflow-hidden">
            <img
              src="https://images.pexels.com/photos/7937369/pexels-photo-7937369.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200"
              alt="Architects reviewing interior design drawings inside a house"
              className="work-image h-[520px] w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section id="services" className="px-6 py-24 lg:px-10 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="section-kicker">What we do</p>
            <h2 className="mt-5 text-4xl font-black uppercase leading-none tracking-[-0.06em] text-[#211a14] sm:text-6xl">
              Practical building services from idea to site.
            </h2>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-[#5f5349]">
              Three core services that work together to make your project easier to plan, draw, and build.
            </p>
          </div>

          <div className="mt-16 divide-y divide-[#211a14]/18 border-y border-[#211a14]/18">
            {servicesPreview.map((service, index) => (
              <article
                key={service.title}
                className="service-row grid gap-8 py-10 md:grid-cols-[0.5fr_1fr_1.3fr] md:items-start"
              >
                <span className="text-sm font-bold uppercase tracking-[0.3em] text-[#9a6b2f]">0{index + 1}</span>
                <h3 className="text-3xl font-black uppercase leading-none tracking-[-0.05em] md:text-5xl">
                  {service.title}
                </h3>
                <p className="max-w-2xl text-lg leading-8 text-[#5f5349]">{service.description}</p>
              </article>
            ))}
          </div>

          <div className="mt-10">
            <Link
              to="/services"
              className="inline-flex items-center gap-3 bg-[#211a14] px-7 py-4 text-sm font-bold uppercase tracking-[0.22em] text-white transition hover:bg-[#9a6b2f]"
            >
              See full services
              <span>-&gt;</span>
            </Link>
          </div>
        </div>
      </section>

      <section id="photos" className="px-6 py-24 lg:px-10 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="section-kicker">Survey and plans</p>
            <h2 className="mt-5 text-4xl font-black uppercase leading-none tracking-[-0.06em] text-[#211a14] sm:text-6xl">
              Photos that show the technical work.
            </h2>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-[#5f5349]">
              From measuring the land to preparing readable drawings, these visuals show how Baraji supports decisions before work begins on site.
            </p>
          </div>

          <div className="mt-16 grid gap-8 lg:grid-cols-3">
            {photoFeatures.map((item) => (
              <figure key={item.title} className="photo-panel group">
                <div className="overflow-hidden bg-[#211a14]">
                  <img
                    src={item.image}
                    alt={item.alt}
                    className="h-[420px] w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <figcaption className="pt-6">
                  <h3 className="text-2xl font-black uppercase tracking-[-0.04em] text-[#211a14]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-base leading-7 text-[#5f5349]">{item.description}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="bg-[#e6dccd] px-6 py-24 lg:px-10 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <p className="section-kicker">How we work</p>
              <h2 className="mt-5 text-4xl font-black uppercase leading-none tracking-[-0.06em] sm:text-6xl">
                Clear steps before construction starts.
              </h2>
            </div>
            <div className="space-y-10 text-lg leading-8 text-[#5f5349]">
              <p>
                We begin with your site, budget, family needs, and preferred style. From there, we prepare drawings and design direction that can be discussed, adjusted, and used with confidence.
              </p>
              <div className="grid gap-5 sm:grid-cols-2">
                {projectTypes.map((type) => (
                  <div
                    key={type}
                    className="border-t border-[#211a14]/18 pt-5 text-xl font-bold text-[#211a14]"
                  >
                    {type}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#211a14] px-6 py-24 text-white lg:px-10 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="section-kicker text-[#f5c15c]">Next step</p>
            <h2 className="mt-5 text-4xl font-black uppercase leading-none tracking-[-0.06em] sm:text-6xl">
              Ready to plan your next space?
            </h2>
            <p className="mt-7 max-w-xl text-lg leading-8 text-white/72">
              Send a quick message about your site, interior, house plan, or survey needs. Baraji Construction Company will help you define the next step.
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
                <svg viewBox="0 0 32 32" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                  <path d="M19.11 17.39c-.27-.13-1.6-.79-1.85-.88-.25-.09-.43-.13-.6.13-.18.27-.7.88-.85 1.06-.16.18-.31.2-.58.07-.27-.13-1.14-.42-2.17-1.34-.8-.71-1.34-1.59-1.5-1.86-.16-.27-.02-.41.12-.55.13-.13.27-.31.4-.47.13-.16.18-.27.27-.45.09-.18.04-.34-.02-.47-.07-.13-.6-1.45-.83-1.99-.22-.53-.44-.45-.6-.46h-.51c-.18 0-.47.07-.71.34-.25.27-.94.92-.94 2.24 0 1.32.96 2.6 1.1 2.78.13.18 1.9 2.9 4.6 4.06.64.28 1.14.44 1.53.57.64.2 1.23.17 1.69.1.52-.08 1.6-.65 1.83-1.28.22-.63.22-1.17.16-1.28-.07-.11-.25-.18-.52-.31zm-3.06 6.1h-.01a8.05 8.05 0 0 1-4.1-1.12l-.29-.17-2.43.64.65-2.37-.19-.3a8.07 8.07 0 1 1 6.37 3.32zm6.87-15.07A10.35 10.35 0 0 0 4.4 19.78L3 25l5.34-1.4a10.34 10.34 0 0 0 4.95 1.26h.01a10.35 10.35 0 0 0 7.32-17.65z" />
                </svg>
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
