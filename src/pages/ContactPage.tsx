import { Link } from "react-router-dom";
import Header from "../components/Header";
import ContactForm from "../components/ContactForm";

const contactInfo = [
  {
    label: "Call us",
    value: "+256 761 411 120",
    href: "tel:+256761411120",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true">
        <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1-.24 11.36 11.36 0 0 0 3.58.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.36 11.36 0 0 0 .57 3.58 1 1 0 0 1-.24 1z" />
      </svg>
    ),
  },
  {
    label: "WhatsApp",
    value: "+256 761 411 120",
    href: "https://wa.me/256761411120",
    icon: (
      <svg viewBox="0 0 32 32" className="h-6 w-6" fill="currentColor" aria-hidden="true">
        <path d="M19.11 17.39c-.27-.13-1.6-.79-1.85-.88-.25-.09-.43-.13-.6.13-.18.27-.7.88-.85 1.06-.16.18-.31.2-.58.07-.27-.13-1.14-.42-2.17-1.34-.8-.71-1.34-1.59-1.5-1.86-.16-.27-.02-.41.12-.55.13-.13.27-.31.4-.47.13-.16.18-.27.27-.45.09-.18.04-.34-.02-.47-.07-.13-.6-1.45-.83-1.99-.22-.53-.44-.45-.6-.46h-.51c-.18 0-.47.07-.71.34-.25.27-.94.92-.94 2.24 0 1.32.96 2.6 1.1 2.78.13.18 1.9 2.9 4.6 4.06.64.28 1.14.44 1.53.57.64.2 1.23.17 1.69.1.52-.08 1.6-.65 1.83-1.28.22-.63.22-1.17.16-1.28-.07-.11-.25-.18-.52-.31zm-3.06 6.1h-.01a8.05 8.05 0 0 1-4.1-1.12l-.29-.17-2.43.64.65-2.37-.19-.3a8.07 8.07 0 1 1 6.37 3.32zm6.87-15.07A10.35 10.35 0 0 0 4.4 19.78L3 25l5.34-1.4a10.34 10.34 0 0 0 4.95 1.26h.01a10.35 10.35 0 0 0 7.32-17.65z" />
      </svg>
    ),
  },
  {
    label: "Email",
    value: "Baraji Construction",
    href: "mailto:jozekatalikawe@gmail.com",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true">
        <path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm9 8.06L4.4 7H19.6L12 13.06zM4 8.5V18h16V8.5l-7.42 5.84a1 1 0 0 1-1.16 0L4 8.5z" />
      </svg>
    ),
  },
];

const offices = [
  {
    title: "Design studio",
    description: "Interior concepts, finish samples, and client meetings.",
  },
  {
    title: "Drawing office",
    description: "House plans, construction drawings, and approvals support.",
  },
  {
    title: "Survey team",
    description: "Site visits, measurements, and setting out for construction.",
  },
];

const faqs = [
  {
    question: "How quickly can you start a project?",
    answer:
      "Most consultations are scheduled within a few days. Survey and design work usually begins within one to two weeks, depending on the size of the project.",
  },
  {
    question: "Do you handle approvals and permits?",
    answer:
      "Yes. We prepare the drawings needed for local approvals and can guide you through the permit process for your plot.",
  },
  {
    question: "Can I request a single service only?",
    answer:
      "Of course. You can ask for interior design, house plans, or land survey on their own, or combine them for a complete package.",
  },
  {
    question: "Do you work outside your home city?",
    answer:
      "Yes. We travel to project sites as needed for surveys, design meetings, and construction visits. Travel costs are discussed in advance.",
  },
];

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#f5f0e8] text-[#211a14]">
      <section className="relative min-h-[70vh] overflow-hidden bg-[#18130f] text-white">
        <img
          src="https://images.pexels.com/photos/7937754/pexels-photo-7937754.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=1800"
          alt="Baraji Construction team preparing building plans"
          className="hero-image absolute inset-0 h-full w-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#120d09]/95 via-[#120d09]/66 to-[#120d09]/12" />

        <Header />

        <div className="relative z-10 mx-auto flex min-h-[calc(70vh-88px)] w-full max-w-7xl items-center px-6 pb-16 pt-10 lg:px-10">
          <div className="max-w-3xl">
            <p className="reveal text-sm font-semibold uppercase tracking-[0.5em] text-[#f5c15c]">
              Contact us
            </p>
            <h1 className="reveal mt-8 text-5xl font-black uppercase leading-[0.9] tracking-[-0.08em] text-white sm:text-7xl lg:text-8xl">
              Let’s start your next project.
            </h1>
            <p className="reveal mt-8 max-w-xl text-lg leading-8 text-white/82 sm:text-xl">
              Reach out for interior design, house plans, or land survey work. We respond quickly and help you define the next step.
            </p>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 lg:px-10 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-3">
          {contactInfo.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target={item.href.startsWith("http") ? "_blank" : undefined}
              rel={item.href.startsWith("http") ? "noreferrer" : undefined}
              className="group flex items-center gap-5 border border-[#211a14]/15 bg-white p-6 transition hover:border-[#9a6b2f] hover:bg-[#e6dccd]"
            >
              <span className="grid h-14 w-14 place-items-center bg-[#211a14] text-[#f5c15c] transition group-hover:bg-[#9a6b2f] group-hover:text-white">
                {item.icon}
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#9a6b2f]">
                  {item.label}
                </p>
                <p className="mt-2 text-2xl font-black uppercase tracking-[-0.04em] text-[#211a14]">
                  {item.value}
                </p>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="px-6 py-12 lg:px-10 lg:py-16">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="section-kicker">Send a message</p>
            <h2 className="mt-5 text-4xl font-black uppercase leading-none tracking-[-0.06em] sm:text-6xl">
              Tell us about your project.
            </h2>
            <p className="mt-7 max-w-xl text-lg leading-8 text-[#5f5349]">
              Share a few details about your site, the type of space you have in mind, and how we can help. We will reply with the next step.
            </p>

            <div className="mt-10 grid gap-6 sm:grid-cols-3">
              {offices.map((office) => (
                <div
                  key={office.title}
                  className="border-t-2 border-[#211a14] pt-4"
                >
                  <p className="text-lg font-black uppercase tracking-[-0.04em] text-[#211a14]">
                    {office.title}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-[#5f5349]">{office.description}</p>
                </div>
              ))}
            </div>
          </div>

          <ContactForm />
        </div>
      </section>

      <section className="bg-[#211a14] px-6 py-24 text-white lg:px-10 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="section-kicker text-[#f5c15c]">Frequently asked</p>
            <h2 className="mt-5 text-4xl font-black uppercase leading-none tracking-[-0.06em] sm:text-6xl">
              Common questions before we start.
            </h2>
          </div>
          <div className="mt-14 grid gap-8 md:grid-cols-2">
            {faqs.map((faq) => (
              <article
                key={faq.question}
                className="border-t border-white/15 pt-6"
              >
                <h3 className="text-2xl font-black uppercase tracking-[-0.04em]">
                  {faq.question}
                </h3>
                <p className="mt-3 text-base leading-7 text-white/72">{faq.answer}</p>
              </article>
            ))}
          </div>

          <div className="mt-16 flex flex-col gap-4 sm:flex-row">
            <a
              href="https://wa.me/256761411120"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-3 bg-[#25D366] px-7 py-4 text-sm font-bold uppercase tracking-[0.22em] text-white transition hover:bg-emerald-600"
            >
              <svg viewBox="0 0 32 32" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                <path d="M19.11 17.39c-.27-.13-1.6-.79-1.85-.88-.25-.09-.43-.13-.6.13-.18.27-.7.88-.85 1.06-.16.18-.31.2-.58.07-.27-.13-1.14-.42-2.17-1.34-.8-.71-1.34-1.59-1.5-1.86-.16-.27-.02-.41.12-.55.13-.13.27-.31.4-.47.13-.16.18-.27.27-.45.09-.18.04-.34-.02-.47-.07-.13-.6-1.45-.83-1.99-.22-.53-.44-.45-.6-.46h-.51c-.18 0-.47.07-.71.34-.25.27-.94.92-.94 2.24 0 1.32.96 2.6 1.1 2.78.13.18 1.9 2.9 4.6 4.06.64.28 1.14.44 1.53.57.64.2 1.23.17 1.69.1.52-.08 1.6-.65 1.83-1.28.22-.63.22-1.17.16-1.28-.07-.11-.25-.18-.52-.31zm-3.06 6.1h-.01a8.05 8.05 0 0 1-4.1-1.12l-.29-.17-2.43.64.65-2.37-.19-.3a8.07 8.07 0 1 1 6.37 3.32zm6.87-15.07A10.35 10.35 0 0 0 4.4 19.78L3 25l5.34-1.4a10.34 10.34 0 0 0 4.95 1.26h.01a10.35 10.35 0 0 0 7.32-17.65z" />
              </svg>
              Chat on WhatsApp
            </a>
            <a
              href="tel:+256761411120"
              className="inline-flex items-center justify-center gap-3 border border-white/40 px-7 py-4 text-sm font-bold uppercase tracking-[0.22em] text-white transition hover:border-[#f5c15c] hover:text-[#f5c15c]"
            >
              Call +256 761 411 120
            </a>
            <Link
              to="/services"
              className="inline-flex items-center justify-center gap-3 border border-white/40 px-7 py-4 text-sm font-bold uppercase tracking-[0.22em] text-white transition hover:border-[#f5c15c] hover:text-[#f5c15c]"
            >
              View services
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
