import { ArrowRight, Check, Cpu, Radio, ShieldCheck, Sparkles, Zap } from "lucide-react";
import { METRICS, KITS, formatPrice, buildWhatsAppUrl } from "../lib/constants";

export default function Hero() {
  return (
    <section id="hero" className="relative pt-32 pb-20 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-60" />
      <div className="absolute inset-0 radial-amber" />
      <div className="absolute top-20 -left-20 w-72 h-72 bg-amber/10 rounded-full blur-3xl animate-float" />
      <div className="absolute top-40 -right-20 w-96 h-96 bg-amber/5 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }} />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-up">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber/30 bg-amber/5 mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber" />
              </span>
              <span className="text-xs font-mono text-amber tracking-widest uppercase">Centro de Comando</span>
            </div>

            <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tight leading-[1.05] text-balance">
              <span className="text-cool-white">Alert</span>
              <span className="block text-gradient-amber">Seguridad</span>
            </h1>

            <p className="mt-6 text-lg md:text-xl text-cool-white-60 leading-relaxed max-w-xl text-balance">
              Cámaras y alarmas para todos, nos adaptamos a tu presupuesto.
              <span className="block mt-2 text-cool-white font-medium">
                Todos nuestros servicios e instalaciones no cobran abono mensual.
              </span>
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#services"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector("#services")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-amber text-obsidian font-semibold hover:bg-amber-400 transition-all hover:shadow-[0_0_32px_rgba(255,184,0,0.5)]"
              >
                Ver servicios
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#ia-simulator"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector("#ia-simulator")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-amber/30 text-cool-white font-semibold hover:bg-amber/10 transition-all"
              >
                <Cpu className="w-4 h-4 text-amber" />
                Analizar mi perímetro
              </a>
            </div>

            <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
              {METRICS.map((m) => (
                <div key={m.label} className="group">
                  <div className="font-display text-3xl md:text-4xl font-bold text-amber tabular-nums">
                    {m.value}
                  </div>
                  <div className="mt-1 text-xs text-cool-white-60 uppercase tracking-wider leading-tight">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative animate-fade-up" style={{ animationDelay: "0.15s" }}>
            <HeroVisual />
          </div>
        </div>

        <MiniCatalog />
      </div>
    </section>
  );
}

function HeroVisual() {
  return (
    <div className="relative">
      <div className="relative aspect-square max-w-md mx-auto">
        <div className="absolute inset-0 rounded-3xl border border-amber/20 bg-tactical/60 backdrop-blur-sm card-glow" />

        <div className="absolute inset-0 rounded-3xl overflow-hidden">
          <div className="absolute inset-0 grid-bg opacity-40" />
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber to-transparent animate-scan" />
        </div>

        <div className="absolute inset-0 flex flex-col items-center justify-center p-8">
          <div className="relative">
            <div className="absolute inset-0 blur-2xl bg-amber/20 rounded-full animate-pulse-amber" />
            <ShieldCheck className="relative w-32 h-32 text-amber animate-glow" strokeWidth={1.2} />
          </div>

          <div className="mt-6 w-full space-y-3">
            <StatusRow icon={<Radio className="w-4 h-4" />} label="Conexión" value="Activa" />
            <StatusRow icon={<Zap className="w-4 h-4" />} label="Señal" value="Estable" />
            <StatusRow icon={<Sparkles className="w-4 h-4" />} label="Estado" value="Protegido" />
          </div>
        </div>

        <div className="absolute -top-3 -right-3 px-3 py-1.5 rounded-full bg-amber text-obsidian text-xs font-mono font-bold tracking-wider">
          LIVE
        </div>
      </div>
    </div>
  );
}

function StatusRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-obsidian/60 border border-amber/10">
      <div className="flex items-center gap-2 text-cool-white-60 text-sm">
        <span className="text-amber">{icon}</span>
        {label}
      </div>
      <span className="text-cool-white text-sm font-mono font-medium">{value}</span>
    </div>
  );
}

function MiniCatalog() {
  return (
    <div className="mt-20">
      <div className="flex items-end justify-between mb-8">
        <div>
          <div className="text-xs font-mono text-amber tracking-widest uppercase mb-2">Mini Catálogo</div>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-cool-white">Kits destacados</h2>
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

      <div className="grid md:grid-cols-3 gap-6">
        {KITS.map((kit, idx) => (
          <article
            key={kit.id}
            className={`group relative rounded-2xl bg-tactical border border-amber/10 overflow-hidden card-glow card-glow-hover transition-all duration-500 hover:-translate-y-1 animate-fade-up ${
              kit.popular ? "ring-1 ring-amber/40" : ""
            }`}
            style={{ animationDelay: `${idx * 0.1}s` }}
          >
            {kit.popular && (
              <div className="absolute top-4 right-4 z-10 px-2.5 py-1 rounded-full bg-amber text-obsidian text-[10px] font-mono font-bold tracking-wider uppercase">
                Popular
              </div>
            )}

            <div className="relative aspect-[4/3] overflow-hidden">
              <img
                src={kit.image}
                alt={kit.name}
                className="w-full h-full object-cover opacity-70 group-hover:opacity-90 group-hover:scale-105 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-tactical via-tactical/40 to-transparent" />
              <div className="absolute bottom-3 left-4 right-4">
                <div className="text-xs font-mono text-amber tracking-wider">{kit.resolution}</div>
                <h3 className="font-display text-xl font-bold text-cool-white">{kit.name}</h3>
              </div>
            </div>

            <div className="p-5">
              <div className="flex items-center gap-2 text-sm text-cool-white-60 mb-4">
                <span className="px-2 py-0.5 rounded-md bg-amber/10 text-amber font-mono text-xs">
                  {kit.cameras} cámaras
                </span>
              </div>

              <ul className="space-y-2 mb-5">
                {kit.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-cool-white-60">
                    <Check className="w-4 h-4 text-amber mt-0.5 flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>

              <div className="grid grid-cols-2 gap-3 pt-4 border-t border-amber/10">
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-cool-white-60 mb-1">Con instalación</div>
                  <div className="font-display text-lg font-bold text-amber">
                    {formatPrice(kit.priceWithInstall)}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-cool-white-60 mb-1">Sin instalación</div>
                  <div className="font-display text-lg font-bold text-cool-white">
                    {formatPrice(kit.priceWithoutInstall)}
                  </div>
                </div>
              </div>

              <a
                href={buildWhatsAppUrl(`Hola, estoy interesado en el ${kit.name} (${kit.resolution}, ${kit.cameras} cámaras). ¿Me pueden dar más información?`)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-amber/10 text-amber font-semibold text-sm hover:bg-amber hover:text-obsidian transition-all"
              >
                Cotizar por WhatsApp
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
