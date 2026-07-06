import { ArrowRight, Check } from "lucide-react";
import { KITS, formatPrice, buildWhatsAppUrl } from "../lib/constants";

export default function Catalog() {
  return (
    // Solución al botón: Agregamos el id="catalog" que busca el Navbar
    // Solución al ancho: py-24 da espacio vertical arriba y abajo
    <section id="catalog" className="relative py-24 overflow-hidden">
      
      {/* Solución al ancho estirado: Este contenedor centra todo y le da el margen correcto */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        <div className="flex items-end justify-between mb-8">
          <div>
            <div className="text-xs font-mono text-amber tracking-widest uppercase mb-2">Catálogo</div>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-cool-white">Lo que necesitas</h2>
          </div>
          <a
            href="#services"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#services")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="hidden sm:inline-flex items-center gap-1.5 text-sm text-amber hover:text-amber-300 transition-colors"
          >
            Ver todos los servicios
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
          {KITS.map((kit, idx) => (
            <article
              key={kit.id}
              className={`group relative rounded-xl bg-tactical border border-amber/10 overflow-hidden card-glow card-glow-hover transition-all duration-500 hover:-translate-y-1 animate-fade-up ${
                kit.popular ? "ring-1 ring-amber/40" : ""
              }`}
              style={{ animationDelay: `${idx * 0.05}s` }}
            >
              {kit.popular && (
                <div className="absolute top-3 right-3 z-10 px-2 py-0.5 rounded-full bg-amber text-obsidian text-[9px] font-mono font-bold tracking-wider uppercase">
                  Popular
                </div>
              )}

              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={kit.image}
                  alt={kit.name}
                  className="w-full h-full object-cover opacity-70 group-hover:opacity-90 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-tactical via-tactical/30 to-transparent" />
                <div className="absolute bottom-2 left-3 right-3">
                  <div className="text-[10px] font-mono text-amber tracking-wider">{kit.resolution}</div>
                  <h3 className="font-display text-lg font-bold text-cool-white leading-tight">{kit.name}</h3>
                </div>
              </div>

              <div className="p-4">
                <div className="flex items-center gap-2 text-xs text-cool-white-60 mb-3">
                  <span className="px-1.5 py-0.5 rounded-md bg-amber/10 text-amber font-mono text-[11px]">
                    {kit.cameras} cámaras
                  </span>
                </div>

                <ul className="space-y-1.5 mb-4">
                  {kit.features.map((f) => (
                    <li key={f} className="flex items-start gap-1.5 text-xs text-cool-white-60">
                      <Check className="w-3.5 h-3.5 text-amber mt-0.5 flex-shrink-0" />
                      <span className="truncate">{f}</span>
                    </li>
                  ))}
                </ul>

                <div className="grid grid-cols-2 gap-2 pt-3 border-t border-amber/10">
                  <div>
                    <div className="text-[9px] uppercase tracking-wider text-cool-white-60 mb-0.5">Con inst.</div>
                    <div className="font-display text-base font-bold text-amber">
                      {formatPrice(kit.priceWithInstall)}
                    </div>
                  </div>
                  <div>
                    <div className="text-[9px] uppercase tracking-wider text-cool-white-60 mb-0.5">Sin inst.</div>
                    <div className="font-display text-base font-bold text-cool-white">
                    {typeof kit.priceWithoutInstall === "string" 
                        ? kit.priceWithoutInstall 
                        : formatPrice(kit.priceWithoutInstall)
                        }
                    </div>
                  </div>
                </div>

                <a
                  href={buildWhatsAppUrl(`Hola, estoy interesado en el ${kit.name} (${kit.resolution}, ${kit.cameras} cámaras). ¿Me pueden dar más información?`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full bg-amber/10 text-amber font-semibold text-xs hover:bg-amber hover:text-obsidian transition-all"
                >
                  Cotizar por WhatsApp
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
        
      </div>
    </section>
  );
}