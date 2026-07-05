import { useEffect, useState } from "react";
import { Menu, X, ShieldAlert } from "lucide-react";
import { NAV_LINKS, buildWhatsAppUrl } from "../lib/constants";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-obsidian/90 backdrop-blur-xl border-b border-amber/10"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between">
        <button
          onClick={() => handleNav("#hero")}
          className="flex items-center gap-2.5 group"
        >
          <span className="relative">
            <ShieldAlert className="w-7 h-7 text-amber transition-transform group-hover:scale-110" />
            <span className="absolute inset-0 blur-md text-amber opacity-40">
              <ShieldAlert className="w-7 h-7" />
            </span>
          </span>
          <span className="font-display font-bold text-cool-white tracking-wider text-lg">
            ALERT<span className="text-amber"> SEGURIDAD</span>
          </span>
        </button>

        <ul className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <button
                onClick={() => handleNav(link.href)}
                className="text-sm text-cool-white-60 hover:text-amber transition-colors font-medium tracking-wide"
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        <a
          href={buildWhatsAppUrl("Hola ALERT SEGURIDAD, quiero más información sobre sus servicios.")}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:inline-flex items-center gap-2 px-5 py-2 rounded-full bg-amber text-obsidian font-semibold text-sm hover:bg-amber-400 transition-all hover:shadow-[0_0_24px_rgba(255,184,0,0.4)]"
        >
          Contactar
        </a>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-cool-white p-2"
          aria-label="Menú"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden bg-obsidian/95 backdrop-blur-xl border-t border-amber/10 animate-fade-in">
          <ul className="px-6 py-4 space-y-3">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <button
                  onClick={() => handleNav(link.href)}
                  className="block w-full text-left py-2 text-cool-white/80 hover:text-amber transition-colors"
                >
                  {link.label}
                </button>
              </li>
            ))}
            <li>
              <a
                href={buildWhatsAppUrl("Hola ALERT SEGURIDAD, quiero más información.")}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center py-3 mt-2 rounded-full bg-amber text-obsidian font-semibold"
              >
                Contactar
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
