import { ShieldAlert, MessageCircle, Mail, MapPin, Phone, ArrowUp } from "lucide-react";
import { NAV_LINKS, buildWhatsAppUrl } from "../lib/constants";

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative border-t border-amber/10 bg-obsidian">
      <div className="absolute inset-0 grid-bg opacity-20" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-14">
        <div className="grid md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <ShieldAlert className="w-7 h-7 text-amber" />
              <span className="font-display font-bold text-cool-white tracking-wider text-lg">
                ALERT<span className="text-amber"> SEGURIDAD</span>
              </span>
            </div>
            <p className="text-sm text-cool-white-60 max-w-md leading-relaxed">
              Cámaras y alarmas para todos. Nos adaptamos a tu presupuesto.
              Sin abono mensual, sin sorpresas. Calidad original garantizada.
            </p>

            <a
              href={buildWhatsAppUrl("Hola ALERT SEGURIDAD, quiero más información.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-amber text-obsidian font-semibold text-sm hover:bg-amber-400 transition-all hover:shadow-[0_0_24px_rgba(255,184,0,0.4)]"
            >
              <MessageCircle className="w-4 h-4" />
              Contactar por WhatsApp
            </a>
          </div>

          <div>
            <h4 className="font-display font-semibold text-cool-white mb-4 text-sm uppercase tracking-wider">
              Navegación
            </h4>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-cool-white-60 hover:text-amber transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-cool-white mb-4 text-sm uppercase tracking-wider">
              Contacto
            </h4>
            <ul className="space-y-3 text-sm text-cool-white-60">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber" />
                +54 9 11 0000-0000
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber" />
                contacto@alertseguridad.com
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-amber" />
                Atención a domicilio en todo el país
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-amber/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-cool-white-60 font-mono">
            © {new Date().getFullYear()} ALERT SEGURIDAD. Todos los derechos reservados.
          </p>
          <button
            onClick={scrollTop}
            className="inline-flex items-center gap-2 text-xs text-cool-white-60 hover:text-amber transition-colors font-mono"
          >
            Volver arriba
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
