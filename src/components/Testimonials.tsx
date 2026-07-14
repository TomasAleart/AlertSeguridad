import { Star, Quote, ShieldCheck } from "lucide-react";
import { TESTIMONIALS } from "../lib/constants";

interface ServicesProps {
  darkMode: boolean;
}

export default function Testimonials({ darkMode }: ServicesProps) {
  return (
    <section 
      id="testimonials" 
      className={`relative py-24 overflow-hidden transition-colors duration-500 ${
        darkMode ? "bg-obsidian" : "bg-slate-50"
      }`}
    >
      {/* Fondos decorativos adaptativos */}
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full blur-3xl transition-colors duration-500 ${
        darkMode ? "bg-amber/8" : "bg-blue-500/5"
      }`} />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* ENCABEZADO */}
        <div className="text-center mb-14">
          <div className={`text-xs font-mono tracking-widest uppercase mb-3 transition-colors duration-300 ${
            darkMode ? "text-amber" : "text-blue-600 font-bold"
          }`}>
            Feedback y Testimonios
          </div>
          <h2 className={`font-display text-3xl md:text-5xl font-bold leading-tight text-balance transition-colors duration-300 ${
            darkMode ? "text-cool-white" : "text-slate-900"
          }`}>
            Lo que dicen{" "}
            <span className={darkMode ? "text-gradient-amber" : "text-[#0D3B8E]"}>
              nuestros clientes
            </span>
          </h2>
        </div>

        {/* GRID DE TESTIMONIOS */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {TESTIMONIALS.map((t, idx) => (
            <article
              key={t.id}
              className={`group relative rounded-2xl p-6 transition-all duration-500 hover:-translate-y-1 animate-fade-up ${
                darkMode 
                  ? "bg-tactical border border-amber/10 card-glow card-glow-hover" 
                  : "bg-white border border-slate-200/80 shadow-sm hover:shadow-md"
              }`}
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              {/* Icono de Comilla */}
              <Quote className={`w-8 h-8 mb-4 transition-colors duration-300 ${
                darkMode ? "text-amber/30" : "text-[#0D3B8E]/20"
              }`} />

              {/* Estrellas */}
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 transition-all duration-300 ${
                      i < t.rating
                        ? darkMode
                          ? "fill-amber text-amber"
                          : "fill-amber-500 text-amber-500"
                        : darkMode
                          ? "fill-cool-white/10 text-cool-white/10"
                          : "fill-slate-200 text-slate-200"
                    }`}
                  />
                ))}
              </div>

              {/* Comentario */}
              <p className={`text-sm leading-relaxed mb-5 min-h-[120px] transition-colors duration-300 ${
                darkMode ? "text-cool-white-60" : "text-slate-600"
              }`}>
                "{t.comment}"
              </p>

              {/* Info del Cliente */}
              <div className={`flex items-center gap-3 pt-4 border-t transition-colors duration-300 ${
                darkMode ? "border-amber/10" : "border-slate-100"
              }`}>
                <img
                  src={t.avatar}
                  alt={t.name}
                  className={`w-10 h-10 rounded-full object-cover border transition-colors duration-300 ${
                    darkMode ? "border-amber/20" : "border-slate-200"
                  }`}
                />
                <div>
                  <div className={`text-sm font-semibold transition-colors duration-300 ${
                    darkMode ? "text-cool-white" : "text-slate-900"
                  }`}>
                    {t.name}
                  </div>
                  <div className={`text-xs transition-colors duration-300 ${
                    darkMode ? "text-cool-white-60" : "text-slate-500"
                  }`}>
                    {t.role}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* BANNER DE CALIDAD GARANTIZADA */}
        <div className="mt-20 relative">
          <div className={`relative rounded-3xl p-10 md:p-16 text-center overflow-hidden border transition-all duration-500 ${
            darkMode 
              ? "bg-gradient-to-br from-tactical via-tactical to-obsidian border-amber/20 card-glow" 
              : "bg-white border-slate-200 shadow-sm"
          }`}>
            <div className="absolute inset-0 grid-bg opacity-30" />
            <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-px h-16 bg-gradient-to-b to-transparent transition-colors duration-500 ${
              darkMode ? "from-amber" : "from-[#0D3B8E]"
            }`} />

            <div className="relative">
              {/* Icono de Garantía */}
              <div className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl border mb-6 transition-colors duration-350 ${
                darkMode 
                  ? "bg-amber/10 border-amber/30 text-amber" 
                  : "bg-[#0D3B8E]/10 border-[#0D3B8E]/20 text-[#0D3B8E]"
              }`}>
                <ShieldCheck className="w-7 h-7" />
              </div>

              {/* Frase Fuerte */}
              <blockquote className={`font-display text-2xl md:text-4xl font-bold leading-snug max-w-4xl mx-auto text-balance transition-colors duration-300 ${
                darkMode ? "text-cool-white" : "text-slate-900"
              }`}>
                "Nosotros nos ocupamos de que las cámaras sean{" "}
                <span className={darkMode ? "text-gradient-amber" : "text-[#0D3B8E]"}>
                  originales y de la mejor calidad
                </span>{" "}
                sin importar su apariencia exterior; porque las cámaras por fuera son todas iguales,{" "}
                <span className={darkMode ? "text-amber" : "text-blue-600"}>
                  pero por dentro la cosa cambia.
                </span>"
              </blockquote>

              {/* Badge inferior */}
              <div className={`mt-8 inline-flex items-center gap-2 px-4 py-1.5 rounded-full border transition-all duration-300 ${
                darkMode 
                  ? "border-amber/30 bg-amber/5 text-amber" 
                  : "border-[#0D3B8E]/20 bg-[#0D3B8E]/5 text-[#0D3B8E]"
              }`}>
                <span className={`w-1.5 h-1.5 rounded-full animate-pulse transition-colors duration-350 ${
                  darkMode ? "bg-amber" : "bg-[#0D3B8E]"
                }`} />
                <span className="text-xs font-mono tracking-widest uppercase">
                  Calidad garantizada
                </span>
              </div>
            </div>
          </div>
        </div>
        
      </div>
    </section>
  );
}