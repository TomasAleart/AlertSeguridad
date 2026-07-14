import {
  Camera,
  Cable,
  Wrench,
  Settings,
  ShieldCheck,
  Users,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import { SERVICES, buildWhatsAppUrl } from "../lib/constants";

const ICONS: Record<string, LucideIcon> = {
  Camera,
  Cable,
  Wrench,
  Settings,
  ShieldCheck,
  Users,
};

interface ServicesProps {
  darkMode: boolean;
}

export default function Services({ darkMode }: ServicesProps) {
  return (
    <section 
      id="services" 
      className={`relative py-20 overflow-hidden transition-colors duration-500 ${
        darkMode ? "bg-obsidian text-cool-white" : "bg-white text-slate-900"
      }`}
    >
      {/* Fondos decorativos adaptativos */}
      <div className={`absolute inset-0 grid-bg opacity-30 transition-opacity duration-500`} />
      <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-3xl transition-colors duration-500 ${
        darkMode ? "bg-amber/5" : "bg-blue-500/5"
      }`} />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* ENCABEZADO */}
        <div className="max-w-2xl mb-14">
          <div className={`text-xs font-mono tracking-widest uppercase mb-3 transition-colors duration-300 ${
            darkMode ? "text-amber" : "text-blue-600 font-bold"
          }`}>
            Catálogo de Servicios
          </div>
          
          <h2 className={`font-display text-3xl md:text-5xl font-bold leading-tight text-balance transition-colors duration-300 ${
            darkMode ? "text-cool-white" : "text-slate-900"
          }`}>
            Servicios técnicos para
            <span className={darkMode ? "text-gradient-amber" : "text-blue-600 block sm:inline"}>
              {" "}casas, comercios y empresas
            </span>
          </h2>
          
          <p className={`mt-4 text-lg transition-colors duration-300 ${
            darkMode ? "text-cool-white-60" : "text-slate-600"
          }`}>
            Nos adaptamos a tu presupuesto. Sin abono mensual, sin sorpresas.
          </p>
        </div>

        {/* TARJETAS DE SERVICIOS */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((service, idx) => {
            const Icon = ICONS[service.icon] ?? Camera;
            return (
              <article
                key={service.id}
                className={`group relative rounded-2xl p-6 overflow-hidden transition-all duration-500 hover:-translate-y-1 animate-fade-up ${
                  darkMode 
                    ? "bg-tactical border border-amber/10 card-glow card-glow-hover" 
                    : "bg-slate-50 border border-slate-200/60 shadow-sm hover:shadow-md"
                }`}
                style={{ animationDelay: `${idx * 0.08}s` }}
              >
                {/* Efecto de luz interna en hover adaptado al tema */}
                <div className={`absolute -top-12 -right-12 w-32 h-32 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${
                  darkMode ? "bg-amber/5" : "bg-blue-500/10"
                }`} />

                <div className="relative">
                  {/* ÍCONO */}
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl border mb-5 transition-all duration-300 ${
                    darkMode 
                      ? "bg-amber/10 border-amber/20 group-hover:bg-amber group-hover:border-amber" 
                      : "bg-[#0D3B8E]/10 border-[#0D3B8E]/20 group-hover:bg-[#0D3B8E] group-hover:border-[#0D3B8E]"
                  }`}>
                    <Icon className={`w-6 h-6 transition-colors ${
                      darkMode 
                        ? "text-amber group-hover:text-obsidian" 
                        : "text-[#0D3B8E] group-hover:text-white"
                    }`} />
                  </div>

                  {/* TÍTULO */}
                  <h3 className={`font-display text-xl font-bold mb-2 transition-colors duration-300 ${
                    darkMode ? "text-cool-white" : "text-slate-900"
                  }`}>
                    {service.title}
                  </h3>
                  
                  {/* DESCRIPCIÓN */}
                  <p className={`text-sm leading-relaxed mb-5 transition-colors duration-300 ${
                    darkMode ? "text-cool-white-60" : "text-slate-600"
                  }`}>
                    {service.description}
                  </p>

                  {/* CARACTERÍSTICAS / ITEMS */}
                  <ul className="space-y-1.5 mb-5">
                    {service.features.map((f) => (
                      <li key={f} className={`flex items-center gap-2 text-xs transition-colors duration-300 ${
                        darkMode ? "text-cool-white-60" : "text-slate-600"
                      }`}>
                        <span className={`w-1 h-1 rounded-full transition-colors duration-300 ${
                          darkMode ? "bg-amber" : "bg-blue-500"
                        }`} />
                        {f}
                      </li>
                    ))}
                  </ul>

                  {/* BOTÓN / ENLACE */}
                  <a
                    href={buildWhatsAppUrl(`Hola, me interesa el servicio: ${service.title}. ¿Me pueden asesorar?`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1.5 text-sm font-semibold transition-colors duration-300 ${
                      darkMode ? "text-amber hover:text-amber-300" : "text-[#0D3B8E] hover:text-blue-600"
                    }`}
                  >
                    Solicitar
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}