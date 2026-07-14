import { useEffect, useState } from "react";
import { Menu, X, ShieldAlert, Sun, Moon } from "lucide-react";
import { NAV_LINKS, buildWhatsAppUrl } from "../lib/constants";

interface NavbarProps {
  darkMode: boolean;
  toggleTheme: () => void;
}

export default function Navbar({ darkMode, toggleTheme }: NavbarProps) {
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
          ? darkMode
            ? "bg-obsidian/90 backdrop-blur-xl border-b border-amber/10"
            : "bg-white/90 backdrop-blur-xl border-b border-slate-200/80 shadow-sm"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* LOGO */}
        <button
          onClick={() => handleNav("#hero")}
          className="flex items-center gap-2.5 group"
        >
          <span className="relative">
            <ShieldAlert 
              className={`w-7 h-7 transition-transform group-hover:scale-110 ${
                darkMode ? "text-amber" : "text-[#0D3B8E]"
              }`} 
            />
            {darkMode && (
              <span className="absolute inset-0 blur-md text-amber opacity-40">
                <ShieldAlert className="w-7 h-7" />
              </span>
            )}
          </span>
          <span className={`font-display font-bold tracking-wider text-lg ${
            darkMode ? "text-cool-white" : "text-[#0D3B8E]"
          }`}>
            ALERT<span className={darkMode ? "text-amber" : "text-blue-500"}> SEGURIDAD</span>
          </span>
        </button>

        {/* ENLACES (DESKTOP) */}
        <ul className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <button
                onClick={() => handleNav(link.href)}
                className={`text-sm transition-colors font-medium tracking-wide ${
                  darkMode 
                    ? "text-cool-white-60 hover:text-amber" 
                    : "text-slate-600 hover:text-[#0D3B8E]"
                }`}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        {/* BOTÓN TEMA & CONTACTAR (DESKTOP) */}
        <div className="hidden md:flex items-center gap-4">
          {/* Switch de Tema Claro/Oscuro */}
          <button
            onClick={toggleTheme}
            className={`p-2 rounded-full transition-all duration-300 ${
              darkMode 
                ? "bg-tactical text-amber hover:bg-amber/10" 
                : "bg-slate-100 text-[#0D3B8E] hover:bg-blue-100"
            }`}
            aria-label="Cambiar tema"
          >
            {darkMode ? <Sun className="w-4.5 h-4.5" /> : <Moon className="w-4.5 h-4.5" />}
          </button>

          <a
            href={buildWhatsAppUrl("Hola ALERT SEGURIDAD, quiero más información sobre sus servicios.")}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 px-5 py-2 rounded-full font-semibold text-sm transition-all ${
              darkMode 
                ? "bg-amber text-obsidian hover:bg-amber-400 hover:shadow-[0_0_24px_rgba(255,184,0,0.4)]" 
                : "bg-[#0D3B8E] text-white hover:bg-[#0E44A7] hover:shadow-[0_0_24px_rgba(13,59,142,0.3)]"
            }`}
          >
            Contactar
          </a>
        </div>

        {/* BOTONES MÓVILES (Menú Hamburguesa + Cambio de Tema rápido en celular) */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={toggleTheme}
            className={`p-2 rounded-full transition-all duration-300 ${
              darkMode 
                ? "text-amber hover:bg-amber/10" 
                : "text-[#0D3B8E] hover:bg-blue-50"
            }`}
            aria-label="Cambiar tema"
          >
            {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>

          <button
            onClick={() => setOpen(!open)}
            className={`p-2 transition-colors ${darkMode ? "text-cool-white" : "text-slate-800"}`}
            aria-label="Menú"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* MENÚ DESPLEGABLE MÓVIL */}
      {open && (
        <div className={`md:hidden border-t animate-fade-in ${
          darkMode 
            ? "bg-obsidian/95 backdrop-blur-xl border-amber/10" 
            : "bg-white/95 backdrop-blur-xl border-slate-200"
        }`}>
          <ul className="px-6 py-4 space-y-3">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <button
                  onClick={() => handleNav(link.href)}
                  className={`block w-full text-left py-2 transition-colors ${
                    darkMode 
                      ? "text-cool-white/80 hover:text-amber" 
                      : "text-slate-600 hover:text-[#0D3B8E] font-medium"
                  }`}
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
                className={`block w-full text-center py-3 mt-2 rounded-full font-semibold transition-all ${
                  darkMode 
                    ? "bg-amber text-obsidian" 
                    : "bg-[#0D3B8E] text-white shadow-md"
                }`}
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