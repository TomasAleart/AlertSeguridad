import { ArrowRight } from "lucide-react";

interface HeroProps {
  darkMode: boolean;
}

export default function Hero({ darkMode }: HeroProps) {
  return (
    // 1. SOLUCIÓN RESPONSIVE (Alto de pantalla adaptable): 'min-h-screen pt-16' evita que se asome el catálogo abajo en monitores grandes.
    // 2. CAMBIO DE FONDO: Pasa de obsidian en modo oscuro a una transición de blanco/celeste muy suave en modo claro.
    <section 
      id="hero" 
      className={`relative min-h-screen pt-16 flex items-center overflow-hidden transition-colors duration-500 ${
        darkMode 
          ? "bg-obsidian" 
          : "bg-gradient-to-b from-slate-50 via-white to-blue-50/40"
      }`}
    >
      {/* Contenedor central adaptable */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12 md:py-20 w-full">
        
        {/* RESPONSIVE GRID: 1 columna en celulares ('grid-cols-1'), 2 columnas en compu ('md:grid-cols-2') */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          {/* TEXTO (Centrado en móviles, alineado a la izquierda en computadoras) */}
          <div className="text-center md:text-left z-10">
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-none">
              <span className={darkMode ? "text-cool-white" : "text-[#0D3B8E]"}>
                Alert
              </span>
              <br />
              <span className={darkMode ? "text-amber" : "text-blue-500"}>
                Seguridad
              </span>
            </h1>

            <p className={`mt-6 text-base sm:text-lg md:text-xl leading-relaxed max-w-xl mx-auto md:mx-0 text-balance transition-colors duration-500 ${
              darkMode ? "text-cool-white-60" : "text-slate-600"
            }`}>
              Cámaras y alarmas para todos, nos adaptamos a tu presupuesto.
              <span className={`block mt-2 font-medium ${
                darkMode ? "text-cool-white" : "text-slate-800"
              }`}>
                Todos nuestros servicios e instalaciones no cobran abono mensual.
              </span>
            </p>

            <div className="mt-8 flex flex-wrap justify-center md:justify-start gap-4">
              <a
                href="#services"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector("#services")?.scrollIntoView({ behavior: "smooth" });
                }}
                className={`group inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-semibold transition-all duration-300 ${
                  darkMode 
                    ? "bg-amber text-obsidian hover:bg-amber-400 hover:shadow-[0_0_32px_rgba(255,184,0,0.5)]" 
                    : "bg-[#0D3B8E] text-white hover:bg-[#0E44A7] hover:shadow-[0_0_32px_rgba(13,59,142,0.3)]"
                }`}
              >
                Ver servicios
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>

          {/* IMAGEN DEL LOGO (Adaptable según el modo actual) */}
          <div className="relative animate-fade-up flex justify-center z-10" style={{ animationDelay: "0.15s" }}>
            <div className={`relative max-w-md w-full rounded-3xl overflow-hidden border p-2 transition-all duration-500 ${
              darkMode 
                ? "border-amber/20 bg-tactical/50 shadow-[0_0_50px_rgba(255,184,0,0.15)]" 
                : "border-blue-100 bg-white shadow-[0_20px_50px_rgba(37,99,235,0.1)]"
            }`}>
              <img 
                // CAMBIO DINÁMICO DE IMAGEN:
                // Si está en oscuro muestra tu logo original. Si está en claro, muestra logoClaro.jpeg
                src={darkMode ? "imagenes/logoOscuro.png" : "imagenes/logoClaro.png"} 
                alt="Cámara de Seguridad Alert" 
                className="rounded-2xl w-full object-cover aspect-square"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}