import { ArrowRight, Cpu} from "lucide-react";

export default function Hero() {
  return (
    <section id="hero" className="relative pt-32 pb-20 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-60" />
      <div className="absolute inset-0 radial-amber" />
      <div className="absolute top-20 -left-20 w-72 h-72 bg-amber/10 rounded-full blur-3xl animate-float" />
      <div className="absolute top-40 -right-20 w-96 h-96 bg-amber/5 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }} />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Añadimos pt-6 y lg:pt-12 para bajar el título y centrarlo visualmente con la foto */}
          <div className="animate-fade-up pt-6 lg:pt-12">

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

          </div>

          <div className="relative animate-fade-up flex justify-center" style={{ animationDelay: "0.15s" }}>
            <img 
              src="imagenes/logo.png" 
              alt="Cámara de Seguridad Alert" 
              className="rounded-3xl border border-amber/20 max-w-md w-full object-cover aspect-[2/2] shadow-[0_0_50px_rgba(255,184,0,0.15)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}