import { ShieldAlert, MessageCircle, Mail, MapPin, Phone, ArrowUp } from "lucide-react";
import { NAV_LINKS, buildWhatsAppUrl } from "../lib/constants";

interface ServicesProps {
  darkMode: boolean;
}

export default function Footer({ darkMode }: ServicesProps) {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className={`relative border-t transition-all duration-500 ${
      darkMode 
        ? "border-amber/10 bg-obsidian text-cool-white-60" 
        : "border-slate-200 bg-slate-50 text-slate-600"
    }`}>
      {/* Fondo de malla */}
      <div className="absolute inset-0 grid-bg opacity-20" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-14">
        <div className="grid md:grid-cols-4 gap-10">
          
          {/* Columna 1: Info e Identidad */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <ShieldAlert className={`w-7 h-7 transition-colors duration-300 ${
                darkMode ? "text-amber" : "text-[#0D3B8E]"
              }`} />
              <span className={`font-display font-bold tracking-wider text-lg transition-colors duration-300 ${
                darkMode ? "text-cool-white" : "text-[#0D3B8E]"
              }`}>
                ALERT<span className={darkMode ? "text-amber" : "text-blue-500"}> SEGURIDAD</span>
              </span>
            </div>
            <p className={`text-sm max-w-md leading-relaxed transition-colors duration-300 ${
              darkMode ? "text-cool-white-60" : "text-slate-600"
            }`}>
              Cámaras y alarmas para todos. Nos adaptamos a tu presupuesto.
              Sin abono mensual, sin sorpresas. Calidad original garantizada.
            </p>

            <a
              href={buildWhatsAppUrl("Hola ALERT SEGURIDAD, quiero más información.")}
              target="_blank"
              rel="noopener noreferrer"
              className={`mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-sm transition-all duration-300 ${
                darkMode 
                  ? "bg-amber text-obsidian hover:bg-amber-400 hover:shadow-[0_0_24px_rgba(255,184,0,0.4)]" 
                  : "bg-[#0D3B8E] text-white hover:bg-blue-800 hover:shadow-[0_0_24px_rgba(13,59,142,0.25)]"
              }`}
            >
              <MessageCircle className="w-4 h-4" />
              Contactar por WhatsApp
            </a>
          </div>

          {/* Columna 2: Navegación */}
          <div>
            <h4 className={`font-display font-semibold mb-4 text-sm uppercase tracking-wider transition-colors duration-300 ${
              darkMode ? "text-cool-white" : "text-slate-900"
            }`}>
              Navegación
            </h4>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`text-sm transition-colors duration-300 ${
                      darkMode 
                        ? "text-cool-white-60 hover:text-amber" 
                        : "text-slate-600 hover:text-[#0D3B8E]"
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Columna 3: Información de Contacto */}
          <div>
            <h4 className={`font-display font-semibold mb-4 text-sm uppercase tracking-wider transition-colors duration-300 ${
              darkMode ? "text-cool-white" : "text-slate-900"
            }`}>
              Contacto
            </h4>
            <ul className={`space-y-3 text-sm transition-colors duration-300 ${
              darkMode ? "text-cool-white-60" : "text-slate-600"
            }`}>
              <li className="flex items-center gap-2">
                <Phone className={`w-4 h-4 transition-colors duration-300 ${
                  darkMode ? "text-amber" : "text-[#0D3B8E]"
                }`} />
                +54 9 11 0000-0000
              </li>
              <li className="flex items-center gap-2">
                <Mail className={`w-4 h-4 transition-colors duration-300 ${
                  darkMode ? "text-amber" : "text-[#0D3B8E]"
                }`} />
                contacto@alertseguridad.com
              </li>
              <li className="flex items-center gap-2">
                <MapPin className={`w-4 h-4 transition-colors duration-300 ${
                  darkMode ? "text-amber" : "text-[#0D3B8E]"
                }`} />
                Atención a domicilio en todo el país
              </li>
            </ul>
          </div>
        </div>

        {/* Barra inferior */}
        <div className={`mt-12 pt-6 border-t flex flex-col sm:flex-row items-center justify-between gap-4 transition-colors duration-300 ${
          darkMode ? "border-amber/10" : "border-slate-200"
        }`}>
          <p className={`text-xs font-mono transition-colors duration-300 ${
            darkMode ? "text-cool-white-60" : "text-slate-500"
          }`}>
            © {new Date().getFullYear()} ALERT SEGURIDAD. Todos los derechos reservados.
          </p>
          <button
            onClick={scrollTop}
            className={`inline-flex items-center gap-2 text-xs font-mono transition-colors duration-300 ${
              darkMode 
                ? "text-cool-white-60 hover:text-amber" 
                : "text-slate-500 hover:text-[#0D3B8E]"
            }`}
          >
            Volver arriba
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}