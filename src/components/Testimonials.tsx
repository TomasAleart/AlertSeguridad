import { Star, Quote, ShieldCheck } from "lucide-react";
import { TESTIMONIALS } from "../lib/constants";

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-amber/8 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="text-xs font-mono text-amber tracking-widest uppercase mb-3">
            Feedback y Testimonios
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-cool-white leading-tight text-balance">
            Lo que dicen <span className="text-gradient-amber">nuestros clientes</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {TESTIMONIALS.map((t, idx) => (
            <article
              key={t.id}
              className="group relative rounded-2xl bg-tactical border border-amber/10 p-6 card-glow card-glow-hover transition-all duration-500 hover:-translate-y-1 animate-fade-up"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <Quote className="w-8 h-8 text-amber/30 mb-4" />

              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < t.rating
                        ? "fill-amber text-amber"
                        : "fill-cool-white/10 text-cool-white/10"
                    }`}
                  />
                ))}
              </div>

              <p className="text-sm text-cool-white-60 leading-relaxed mb-5 min-h-[120px]">
                "{t.comment}"
              </p>

              <div className="flex items-center gap-3 pt-4 border-t border-amber/10">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-10 h-10 rounded-full object-cover border border-amber/20"
                />
                <div>
                  <div className="text-sm font-semibold text-cool-white">{t.name}</div>
                  <div className="text-xs text-cool-white-60">{t.role}</div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-20 relative">
          <div className="relative rounded-3xl bg-gradient-to-br from-tactical via-tactical to-obsidian border border-amber/20 p-10 md:p-16 text-center overflow-hidden card-glow">
            <div className="absolute inset-0 grid-bg opacity-30" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-16 bg-gradient-to-b from-amber to-transparent" />

            <div className="relative">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-amber/10 border border-amber/30 mb-6">
                <ShieldCheck className="w-7 h-7 text-amber" />
              </div>

              <blockquote className="font-display text-2xl md:text-4xl font-bold text-cool-white leading-snug max-w-4xl mx-auto text-balance">
                "Nosotros nos ocupamos de que las cámaras sean
                <span className="text-gradient-amber"> originales y de la mejor calidad</span> sin importar su apariencia exterior;
                porque las cámaras por fuera son todas iguales,
                <span className="text-amber"> pero por dentro la cosa cambia.</span>"
              </blockquote>

              <div className="mt-8 inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber/30 bg-amber/5">
                <span className="w-1.5 h-1.5 rounded-full bg-amber animate-pulse" />
                <span className="text-xs font-mono text-amber tracking-widest uppercase">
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
