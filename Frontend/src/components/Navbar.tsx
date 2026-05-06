import { useEffect, useState } from "react";
import { Menu, X, CalendarHeart } from "lucide-react";
import { Logo } from "./Logo";

const links = [
  { label: "Inicio", href: "#inicio" },
  { label: "Servicios", href: "#servicios" },
  { label: "Programas", href: "#programas" },
  { label: "Sobre Nosotros", href: "#sobre" },
  { label: "Contacto", href: "#contacto" },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "py-2 bg-white/90 backdrop-blur-xl shadow-soft border-b border-white/60"
          : "py-5 bg-white/70 backdrop-blur-md"
      }`}
    >
      <nav className="container-luxe flex items-center justify-between">
        <a href="#inicio" aria-label="Miraculous Hands inicio" className="shrink-0">
          <Logo />
        </a>

        <ul className="hidden md:flex items-center gap-6 lg:gap-9">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="relative text-sm tracking-wide text-foreground/80 hover:text-foreground transition-colors after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-gold after:transition-all hover:after:w-full"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href="#contacto"
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-gradient-gold px-5 py-2.5 text-sm font-medium text-charcoal shadow-gold hover:shadow-elegant transition-all hover:-translate-y-0.5 btn-shimmer"
          >
            <CalendarHeart className="h-4 w-4" />
            Agendar Cita
          </a>
          <button
            className="md:hidden rounded-full p-2 hover:bg-cream transition-colors"
            onClick={() => setOpen((v) => !v)}
            aria-label="Abrir menú"
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-[max-height,opacity] duration-500 ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="container-luxe flex flex-col gap-1 py-4">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-4 py-3 text-base hover:bg-cream transition-colors"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li className="pt-2">
            <a
              href="#contacto"
              onClick={() => setOpen(false)}
              className="block w-full text-center rounded-full bg-gradient-gold px-5 py-3 font-medium text-charcoal"
            >
              Agendar Cita
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
};
