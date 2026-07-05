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
  
  export default function Services() {
    return (
      <section id="services" className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber/5 rounded-full blur-3xl" />
  
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-2xl mb-14">
            <div className="text-xs font-mono text-amber tracking-widest uppercase mb-3">
              Catálogo de Servicios
            </div>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-cool-white leading-tight text-balance">
              Soluciones técnicas para
              <span className="text-gradient-amber"> casas, comercios y empresas</span>
            </h2>
            <p className="mt-4 text-cool-white-60 text-lg">
              Nos adaptamos a tu presupuesto. Sin abono mensual, sin sorpresas.
            </p>
          </div>
  
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICES.map((service, idx) => {
              const Icon = ICONS[service.icon] ?? Camera;
              return (
                <article
                  key={service.id}
                  className="group relative rounded-2xl bg-tactical border border-amber/10 p-6 card-glow card-glow-hover transition-all duration-500 hover:-translate-y-1 animate-fade-up overflow-hidden"
                  style={{ animationDelay: `${idx * 0.08}s` }}
                >
                  <div className="absolute -top-12 -right-12 w-32 h-32 bg-amber/5 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
  
                  <div className="relative">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-amber/10 border border-amber/20 mb-5 group-hover:bg-amber group-hover:border-amber transition-all duration-300">
                      <Icon className="w-6 h-6 text-amber group-hover:text-obsidian transition-colors" />
                    </div>
  
                    <h3 className="font-display text-xl font-bold text-cool-white mb-2">
                      {service.title}
                    </h3>
                    <p className="text-sm text-cool-white-60 leading-relaxed mb-5">
                      {service.description}
                    </p>
  
                    <ul className="space-y-1.5 mb-5">
                      {service.features.map((f) => (
                        <li key={f} className="flex items-center gap-2 text-xs text-cool-white-60">
                          <span className="w-1 h-1 rounded-full bg-amber" />
                          {f}
                        </li>
                      ))}
                    </ul>
  
                    <a
                      href={buildWhatsAppUrl(`Hola, me interesa el servicio: ${service.title}. ¿Me pueden asesorar?`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber hover:text-amber-300 transition-colors"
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
  