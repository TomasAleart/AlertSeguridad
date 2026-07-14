import { ArrowRight, Check } from "lucide-react";
import { KITS, formatPrice, buildWhatsAppUrl } from "../lib/constants";

interface CatalogProps {
  darkMode: boolean;
}

export default function Catalog({ darkMode }: CatalogProps) {
  return (
    <section 
      id="catalog" 
      className={`relative py-24 overflow-hidden transition-colors duration-300 ${
        darkMode ? "bg-obsidian" : "bg-slate-50"
      }`}
    >
      
      {/* Contenedor central */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* ENCABEZADO */}
        <div className="flex items-end justify-between mb-8">
          <div>
            <div className={`text-xs font-mono tracking-widest uppercase mb-2 transition-colors duration-300 ${
              darkMode ? "text-amber" : "text-blue-500"
            }`}>
              Catálogo
            </div>
            <h2 className={`font-display text-2xl md:text-3xl font-bold transition-colors duration-300 ${
              darkMode ? "text-cool-white" : "text-slate-900"
            }`}>
              Lo que necesitas
            </h2>
          </div>
          <a
            href="#services"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#services")?.scrollIntoView({ behavior: "smooth" });
            }}
            className={`hidden sm:inline-flex items-center gap-1.5 text-sm transition-colors duration-300 ${
              darkMode ? "text-amber hover:text-amber-300" : "text-[#0D3B8E] hover:text-blue-600"
            }`}
          >
            Ver todos los servicios
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* CONTENEDOR DE TARJETAS */}
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
          {KITS.map((kit, idx) => (
            <article
              key={kit.id}
              className={`group relative rounded-xl overflow-hidden transition-all duration-500 hover:-translate-y-1 animate-fade-up ${
                darkMode 
                  ? "bg-tactical border border-amber/10 card-glow card-glow-hover" 
                  : "bg-white border border-slate-200/80 shadow-sm hover:shadow-md"
              } ${kit.popular && darkMode ? "ring-1 ring-amber/40" : kit.popular ? "ring-1 ring-blue-500/30" : ""}`}
              style={{ animationDelay: `${idx * 0.05}s` }}
            >
              {/* Etiqueta Popular */}
              {kit.popular && (
                <div className={`absolute top-3 right-3 z-10 px-2 py-0.5 rounded-full text-[9px] font-mono font-bold tracking-wider uppercase transition-colors duration-300 ${
                  darkMode ? "bg-amber text-obsidian" : "bg-[#0D3B8E] text-white"
                }`}>
                  Popular
                </div>
              )}

              {/* Imagen y degradados */}
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={kit.image}
                  alt={kit.name}
                  className={`w-full h-full object-cover transition-all duration-700 group-hover:scale-105 ${
                    darkMode 
                      ? "opacity-70 group-hover:opacity-90" 
                      : "opacity-90 group-hover:opacity-100"
                  }`}
                />
                <div className={`absolute inset-0 bg-gradient-to-t via-transparent to-transparent ${
                  darkMode ? "from-tactical" : "from-white"
                }`} />
                <div className="absolute bottom-2 left-3 right-3">
                  <div className={`text-[10px] font-mono tracking-wider transition-colors duration-300 ${
                    darkMode ? "text-amber" : "text-blue-600 font-semibold"
                  }`}>
                    {kit.resolution}
                  </div>
                  <h3 className={`font-display text-lg font-bold leading-tight transition-colors duration-300 ${
                    darkMode ? "text-cool-white" : "text-slate-900"
                  }`}>
                    {kit.name}
                  </h3>
                </div>
              </div>

              {/* Características del Kit */}
              <div className="p-4">
                <ul className="space-y-1.5 mb-4">
                  {kit.features.map((f) => (
                    <li key={f} className="flex items-start gap-1.5 text-xs">
                      <Check className={`w-3.5 h-3.5 mt-0.5 flex-shrink-0 transition-colors duration-300 ${
                        darkMode ? "text-amber" : "text-blue-500"
                      }`} />
                      <span className={`truncate transition-colors duration-300 ${
                        darkMode ? "text-cool-white-60" : "text-slate-600"
                      }`}>
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Precios y división */}
                <div className={`grid grid-cols-2 gap-2 pt-3 border-t transition-colors duration-300 ${
                  darkMode ? "border-amber/10" : "border-slate-100"
                }`}>
                  <div>
                    <div className={`text-[9px] tracking-wider mb-0.5 min-h-[24px] line-clamp-2 transition-colors duration-300 ${
                      darkMode ? "text-cool-white-60" : "text-slate-500"
                    }`}>
                      {kit.priceLabel1}
                    </div>
                    <div className={`font-display text-base font-bold transition-colors duration-300 ${
                      darkMode ? "text-amber" : "text-[#0D3B8E]"
                    }`}>
                      {formatPrice(kit.priceWithInstall)}
                    </div>
                  </div>
                  <div>
                    <div className={`text-[9px] tracking-wider mb-0.5 min-h-[24px] line-clamp-2 transition-colors duration-300 ${
                      darkMode ? "text-cool-white-60" : "text-slate-500"
                    }`}>
                      {kit.priceLabel2}
                    </div>
                    <div className={`font-display text-base font-bold transition-colors duration-300 ${
                      darkMode ? "text-cool-white" : "text-slate-850"
                    }`}>
                      {typeof kit.priceWithoutInstall === "string" 
                        ? kit.priceWithoutInstall 
                        : formatPrice(kit.priceWithoutInstall)
                      }
                    </div>
                  </div>
                </div>

                {/* Botón de Cotización */}
                <a
                  href={buildWhatsAppUrl(`Hola, estoy interesado en el ${kit.name} (${kit.resolution}). ¿Me pueden dar más información?`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-4 w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full font-semibold text-xs transition-all duration-300 ${
                    darkMode 
                      ? "bg-amber/10 text-amber hover:bg-amber hover:text-obsidian" 
                      : "bg-[#0D3B8E]/10 text-[#0D3B8E] hover:bg-[#0D3B8E] hover:text-white"
                  }`}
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