import ContactForm from "./ContactForm";

export default function ContactBlock() {
  return (
    <section id="contact" className="bg-[#e6dccd] px-6 py-24 lg:px-10 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <img
            src="logo.png"
            alt="Baraji Construction Company logo"
            className="h-20 w-20 bg-[#211a14] p-2"
          />
          <p className="section-kicker mt-8">Contact Baraji</p>
          <h2 className="mt-5 text-4xl font-black uppercase leading-none tracking-[-0.06em] sm:text-6xl">
            Ready to plan your next space?
          </h2>
          <p className="mt-7 max-w-xl text-lg leading-8 text-[#5f5349]">
            Send a quick message about your site, interior, house plan, or survey needs. Baraji Construction Company will help you define the next step.
          </p>
          <div className="mt-10 space-y-4 text-lg font-semibold text-[#211a14]">
            <a
              className="flex items-center gap-3 transition hover:text-[#9a6b2f]"
              href="tel:+256761411120"
            >
              <span className="grid h-10 w-10 place-items-center bg-[#211a14] text-[#f5c15c]">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                  <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1-.24 11.36 11.36 0 0 0 3.58.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.36 11.36 0 0 0 .57 3.58 1 1 0 0 1-.24 1z" />
                </svg>
              </span>
              +256 761 411 120
            </a>
            <a
              className="flex items-center gap-3 transition hover:text-[#9a6b2f]"
              href="https://wa.me/256761411120"
              target="_blank"
              rel="noreferrer"
            >
              <span className="grid h-10 w-10 place-items-center bg-[#25D366] text-white">
                <svg viewBox="0 0 32 32" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                  <path d="M19.11 17.39c-.27-.13-1.6-.79-1.85-.88-.25-.09-.43-.13-.6.13-.18.27-.7.88-.85 1.06-.16.18-.31.2-.58.07-.27-.13-1.14-.42-2.17-1.34-.8-.71-1.34-1.59-1.5-1.86-.16-.27-.02-.41.12-.55.13-.13.27-.31.4-.47.13-.16.18-.27.27-.45.09-.18.04-.34-.02-.47-.07-.13-.6-1.45-.83-1.99-.22-.53-.44-.45-.6-.46h-.51c-.18 0-.47.07-.71.34-.25.27-.94.92-.94 2.24 0 1.32.96 2.6 1.1 2.78.13.18 1.9 2.9 4.6 4.06.64.28 1.14.44 1.53.57.64.2 1.23.17 1.69.1.52-.08 1.6-.65 1.83-1.28.22-.63.22-1.17.16-1.28-.07-.11-.25-.18-.52-.31zm-3.06 6.1h-.01a8.05 8.05 0 0 1-4.1-1.12l-.29-.17-2.43.64.65-2.37-.19-.3a8.07 8.07 0 1 1 6.37 3.32zm6.87-15.07A10.35 10.35 0 0 0 4.4 19.78L3 25l5.34-1.4a10.34 10.34 0 0 0 4.95 1.26h.01a10.35 10.35 0 0 0 7.32-17.65z" />
                </svg>
              </span>
              WhatsApp: +256 761 411 120
            </a>
            <a className="block transition hover:text-[#9a6b2f]" href="mailto:jozekatalikawe@gmail.com">
              Baraji Construction
            </a>
          </div>
        </div>

        <ContactForm />
      </div>
    </section>
  );
}
