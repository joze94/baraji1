import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 80);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    { label: "Home", to: "/" },
    { label: "About us", to: "/about" },
    { label: "Services", to: "/services" },
    { label: "Contact", to: "/contact" },
  ];

  function isActive(to: string) {
    if (to === "/") return location.pathname === "/";
    return location.pathname.startsWith(to);
  }

  return (
    <>
      <header
        className={`site-header fixed inset-x-0 top-0 z-50 flex items-center justify-between bg-[#18130f]/95 px-6 py-3 text-white shadow-md shadow-black/30 backdrop-blur transition-all duration-300 lg:px-10 ${
          scrolled ? "is-visible" : ""
        }`}
      >
        <Link to="/" className="flex items-center gap-3">
          <img
            src="logo.png"
            alt="Baraji Construction Company logo"
            className="h-9 w-9 bg-white p-1 sm:h-10 sm:w-10"
          />
          <span className="font-semibold uppercase tracking-[0.28em] text-white sm:text-sm">Baraji</span>
        </Link>
        <nav className="hidden items-center gap-7 text-sm text-white/82 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`transition hover:text-[#f5c15c] ${
                isActive(item.to) ? "text-[#f5c15c]" : ""
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <a
          href="https://wa.me/256761411120"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 bg-[#25D366] px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-white transition hover:bg-emerald-600"
        >
          <svg viewBox="0 0 32 32" className="h-4 w-4" fill="currentColor" aria-hidden="true">
            <path d="M19.11 17.39c-.27-.13-1.6-.79-1.85-.88-.25-.09-.43-.13-.6.13-.18.27-.7.88-.85 1.06-.16.18-.31.2-.58.07-.27-.13-1.14-.42-2.17-1.34-.8-.71-1.34-1.59-1.5-1.86-.16-.27-.02-.41.12-.55.13-.13.27-.31.4-.47.13-.16.18-.27.27-.45.09-.18.04-.34-.02-.47-.07-.13-.6-1.45-.83-1.99-.22-.53-.44-.45-.6-.46h-.51c-.18 0-.47.07-.71.34-.25.27-.94.92-.94 2.24 0 1.32.96 2.6 1.1 2.78.13.18 1.9 2.9 4.6 4.06.64.28 1.14.44 1.53.57.64.2 1.23.17 1.69.1.52-.08 1.6-.65 1.83-1.28.22-.63.22-1.17.16-1.28-.07-.11-.25-.18-.52-.31zm-3.06 6.1h-.01a8.05 8.05 0 0 1-4.1-1.12l-.29-.17-2.43.64.65-2.37-.19-.3a8.07 8.07 0 1 1 6.37 3.32zm6.87-15.07A10.35 10.35 0 0 0 4.4 19.78L3 25l5.34-1.4a10.34 10.34 0 0 0 4.95 1.26h.01a10.35 10.35 0 0 0 7.32-17.65z" />
          </svg>
          <span className="hidden sm:inline">WhatsApp</span>
        </a>
      </header>

      <header className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
        <Link to="/" className="flex items-center gap-3">
          <img
            src="logo.png"
            alt="Baraji Construction Company logo"
            className="h-12 w-12 rounded-sm bg-white p-1 sm:h-14 sm:w-14"
          />
          <span className="font-semibold uppercase tracking-[0.32em] text-white sm:text-sm">Baraji</span>
        </Link>
        <nav className="hidden items-center gap-8 text-sm text-white/78 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`transition hover:text-[#f5c15c] ${
                isActive(item.to) ? "text-[#f5c15c]" : ""
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </header>
    </>
  );
}
