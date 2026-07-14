import { useState } from "react";
import { Calendar, Clock, MapPin, MessageCircle, ArrowRight, Check } from "lucide-react";
import { SERVICES, buildWhatsAppUrl } from "../lib/constants";

const TIME_SLOTS = ["Mañana (09-12hs)", "Mediodía (12-15hs)", "Tarde (15-18hs)", "Noche (18-21hs)"];

interface ServicesProps {
  darkMode: boolean;
}

export default function ScheduleCTA({ darkMode }: ServicesProps) {
  const [selectedService, setSelectedService] = useState<string>(SERVICES[0].id);
  const [slot, setSlot] = useState<string>(TIME_SLOTS[0]);
  const [location, setLocation] = useState<string>("");
  const [submitted, setSubmitted] = useState(false);

  const service = SERVICES.find((s) => s.id === selectedService) ?? SERVICES[0];

  const message = `Hola ALERT SEGURIDAD, quiero agendar una instalación.
Servicio: ${service.title}
Franja horaria: ${slot}
${location ? `Zona: ${location}` : "Zona: a confirmar"}
Por favor, confirmen disponibilidad. Gracias!`;

  const handleSubmit = () => {
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section 
      id="schedule" 
      className={`relative py-24 overflow-hidden transition-colors duration-500 ${
        darkMode ? "bg-obsidian" : "bg-white"
      }`}
    >
      {/* Fondo decorativo y mallas */}
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full blur-3xl transition-colors duration-500 ${
        darkMode ? "bg-amber/8" : "bg-blue-500/5"
      }`} />

      <div className="relative max-w-5xl mx-auto px-6 lg:px-8">
        
        {/* Contenedor de la Tarjeta Principal */}
        <div className={`relative rounded-3xl border overflow-hidden transition-all duration-500 ${
          darkMode 
            ? "bg-tactical border-amber/20 card-glow" 
            : "bg-slate-50 border-slate-200 shadow-sm"
        }`}>
          {/* Línea de brillo superior adaptativa */}
          <div className={`absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-transparent to-transparent ${
            darkMode ? "via-amber" : "via-blue-500/40"
          }`} />
          <div className={`absolute -top-20 -right-20 w-64 h-64 rounded-full blur-3xl transition-colors duration-500 ${
            darkMode ? "bg-amber/10" : "bg-blue-500/10"
          }`} />

          <div className="grid lg:grid-cols-2 gap-0">
            {/* Columna Izquierda: Formulario */}
            <div className="p-8 md:p-12">
              <div className={`text-xs font-mono tracking-widest uppercase mb-3 transition-colors duration-300 ${
                darkMode ? "text-amber" : "text-blue-600 font-bold"
              }`}>
                Agendar Instalación
              </div>
              
              <h2 className={`font-display text-3xl md:text-4xl font-bold leading-tight text-balance transition-colors duration-300 ${
                darkMode ? "text-cool-white" : "text-slate-900"
              }`}>
                Coordiná tu instalación{" "}
                <span className={darkMode ? "text-gradient-amber" : "text-[#0D3B8E]"}>
                  sin abono mensual
                </span>
              </h2>
              
              <p className={`mt-4 transition-colors duration-300 ${
                darkMode ? "text-cool-white-60" : "text-slate-600"
              }`}>
                Elegí el servicio, la franja horaria y enviá el mensaje preconfigurado por WhatsApp. Respondemos al instante.
              </p>

              <div className="mt-8 space-y-5">
                {/* Selector de Servicios */}
                <Field darkMode={darkMode} icon={<Calendar className="w-4 h-4" />}>
                  <label className={`block text-xs uppercase tracking-wider mb-2 transition-colors duration-300 ${
                    darkMode ? "text-cool-white-60" : "text-slate-500"
                  }`}>
                    Servicio
                  </label>
                  <select
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                    className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 transition-all duration-300 ${
                      darkMode 
                        ? "bg-obsidian/60 border-amber/20 text-cool-white focus:border-amber focus:ring-amber" 
                        : "bg-white border-slate-200 text-slate-900 focus:border-[#0D3B8E] focus:ring-[#0D3B8E]"
                    }`}
                  >
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.id} className={darkMode ? "bg-tactical" : "bg-white text-slate-950"}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </Field>

                {/* Grid de Franjas Horarias */}
                <Field darkMode={darkMode} icon={<Clock className="w-4 h-4" />}>
                  <label className={`block text-xs uppercase tracking-wider mb-2 transition-colors duration-300 ${
                    darkMode ? "text-cool-white-60" : "text-slate-500"
                  }`}>
                    Franja horaria
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {TIME_SLOTS.map((t) => (
                      <button
                        key={t}
                        onClick={() => setSlot(t)}
                        className={`px-3 py-2 rounded-lg text-xs font-medium transition-all duration-300 ${
                          slot === t
                            ? darkMode
                              ? "bg-amber text-obsidian"
                              : "bg-[#0D3B8E] text-white shadow-sm"
                            : darkMode
                              ? "bg-obsidian/60 text-cool-white-60 border border-amber/10 hover:border-amber/40"
                              : "bg-white text-slate-600 border border-slate-200 hover:border-slate-400 hover:text-slate-900"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </Field>

                {/* Entrada de Zona */}
                <Field darkMode={darkMode} icon={<MapPin className="w-4 h-4" />}>
                  <label className={`block text-xs uppercase tracking-wider mb-2 transition-colors duration-300 ${
                    darkMode ? "text-cool-white-60" : "text-slate-500"
                  }`}>
                    Zona (opcional)
                  </label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Ej: Palermo, CABA"
                    className={`w-full border rounded-xl px-4 py-3 text-sm transition-all duration-300 focus:outline-none focus:ring-1 ${
                      darkMode 
                        ? "bg-obsidian/60 border-amber/20 text-cool-white placeholder:text-cool-white-60 focus:border-amber focus:ring-amber" 
                        : "bg-white border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-[#0D3B8E] focus:ring-[#0D3B8E]"
                    }`}
                  />
                </Field>
              </div>
            </div>

            {/* Columna Derecha: Vista Previa */}
            <div className={`relative p-8 md:p-12 border-t lg:border-t-0 lg:border-l flex flex-col transition-colors duration-500 ${
              darkMode ? "bg-obsidian/40 border-amber/10" : "bg-slate-100/50 border-slate-200"
            }`}>
              <div className={`text-xs font-mono tracking-widest uppercase mb-3 transition-colors duration-300 ${
                darkMode ? "text-amber" : "text-blue-600 font-bold"
              }`}>
                Vista previa del mensaje
              </div>

              {/* Contenedor del Mensaje */}
              <div className={`flex-1 rounded-2xl border p-5 font-mono text-sm leading-relaxed whitespace-pre-line transition-all duration-500 ${
                darkMode 
                  ? "bg-obsidian/60 border-amber/10 text-cool-white-60" 
                  : "bg-white border-slate-200 text-slate-700 shadow-inner"
              }`}>
                {message}
              </div>

              <button
                onClick={handleSubmit}
                className="hidden"
                aria-hidden
                tabIndex={-1}
              />

              {/* Botón de Enviar */}
              <a
                href={buildWhatsAppUrl(message)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleSubmit}
                className={`mt-6 w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full font-semibold transition-all duration-300 ${
                  submitted
                    ? "bg-emerald-500 text-white"
                    : darkMode
                      ? "bg-amber text-obsidian hover:bg-amber-400 hover:shadow-[0_0_32px_rgba(255,184,0,0.5)]"
                      : "bg-[#0D3B8E] text-white hover:bg-blue-800 hover:shadow-[0_0_32px_rgba(13,59,142,0.3)]"
                }`}
              >
                {submitted ? (
                  <>
                    <Check className="w-5 h-5" />
                    Mensaje enviado
                  </>
                ) : (
                  <>
                    <MessageCircle className="w-5 h-5" />
                    Enviar por WhatsApp
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </a>

              <p className={`mt-3 text-center text-xs transition-colors duration-300 ${
                darkMode ? "text-cool-white-60" : "text-slate-500"
              }`}>
                Te redirige a WhatsApp con el mensaje ya cargado.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

interface FieldProps {
  icon: React.ReactNode;
  children: React.ReactNode;
  darkMode: boolean;
}

function Field({ icon, children, darkMode }: FieldProps) {
  return (
    <div>
      <div className={`flex items-center gap-2 mb-1 transition-colors duration-300 ${
        darkMode ? "text-amber" : "text-blue-500"
      }`}>
        {icon}
      </div>
      {children}
    </div>
  );
}