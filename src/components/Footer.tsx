import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-[#120d09] px-6 py-16 text-white lg:px-10">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <img
              src="logo.png"
              alt="Baraji Construction Company logo"
              className="h-12 w-12 bg-white p-1"
            />
            <span className="font-semibold uppercase tracking-[0.28em]">Baraji</span>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-7 text-white/68">
            Interior design, house plans, and land survey services for clients who want clear drawings and confident construction decisions.
          </p>
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-[0.28em] text-[#f5c15c]">Navigate</p>
          <ul className="mt-5 space-y-3 text-sm text-white/78">
            <li>
              <Link className="transition hover:text-[#f5c15c]" to="/">
                Home
              </Link>
            </li>
            <li>
              <Link className="transition hover:text-[#f5c15c]" to="/about">
                About us
              </Link>
            </li>
            <li>
              <Link className="transition hover:text-[#f5c15c]" to="/services">
                Services
              </Link>
            </li>
            <li>
              <a className="transition hover:text-[#f5c15c]" href="mailto:jozekatalikawe@gmail.com">
                Contact
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-[0.28em] text-[#f5c15c]">Contact</p>
          <ul className="mt-5 space-y-3 text-sm text-white/78">
            <li>
              <a className="transition hover:text-[#f5c15c]" href="tel:+256761411120">
                +256 761 411 120
              </a>
            </li>
            <li>
              <a
                className="transition hover:text-[#f5c15c]"
                href="https://wa.me/256761411120"
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp: +256 761 411 120
              </a>
            </li>
            <li>
              <a className="transition hover:text-[#f5c15c]" href="mailto:jozekatalikawe@gmail.com">
                Baraji Construction
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-7xl border-t border-white/12 pt-6 text-xs uppercase tracking-[0.22em] text-white/45">
        &copy; {new Date().getFullYear()} Baraji Construction Company
      </div>
    </footer>
  );
}
