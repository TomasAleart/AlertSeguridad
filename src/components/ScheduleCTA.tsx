import { useState } from "react";
import { Calendar, Clock, MapPin, MessageCircle, ArrowRight, Check } from "lucide-react";
import { SERVICES, buildWhatsAppUrl } from "../lib/constants";

const TIME_SLOTS = ["Mañana (09-12hs)", "Mediodía (12-15hs)", "Tarde (15-18hs)", "Noche (18-21hs)"];

export default function ScheduleCTA() {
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
    <section id="schedule" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-amber/8 rounded-full blur-3xl" />

      <div className="relative max-w-5xl mx-auto px-6 lg:px-8">
        <div className="relative rounded-3xl bg-tactical border border-amber/20 card-glow overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber to-transparent" />
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-amber/10 rounded-full blur-3xl" />

          <div className="grid lg:grid-cols-2 gap-0">
            <div className="p-8 md:p-12">
              <div className="text-xs font-mono text-amber tracking-widest uppercase mb-3">
                Agendar Instalación
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-cool-white leading-tight text-balance">
                Coordiná tu instalación <span className="text-gradient-amber">sin abono mensual</span>
              </h2>
              <p className="mt-4 text-cool-white-60">
                Elegí el servicio, la franja horaria y enviá el mensaje preconfigurado por WhatsApp. Respondemos al instante.
              </p>

              <div className="mt-8 space-y-5">
                <Field icon={<Calendar className="w-4 h-4" />}>
                  <label className="block text-xs uppercase tracking-wider text-cool-white-60 mb-2">
                    Servicio
                  </label>
                  <select
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                    className="w-full bg-obsidian/60 border border-amber/20 rounded-xl px-4 py-3 text-cool-white text-sm focus:outline-none focus:border-amber focus:ring-1 focus:ring-amber transition-colors"
                  >
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.id} className="bg-tactical">
                        {s.title}
                      </option>
                    ))}
                  </select>
                </Field>

                <Field icon={<Clock className="w-4 h-4" />}>
                  <label className="block text-xs uppercase tracking-wider text-cool-white-60 mb-2">
                    Franja horaria
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {TIME_SLOTS.map((t) => (
                      <button
                        key={t}
                        onClick={() => setSlot(t)}
                        className={`px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                          slot === t
                            ? "bg-amber text-obsidian"
                            : "bg-obsidian/60 text-cool-white-60 border border-amber/10 hover:border-amber/40"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </Field>

                <Field icon={<MapPin className="w-4 h-4" />}>
                  <label className="block text-xs uppercase tracking-wider text-cool-white-60 mb-2">
                    Zona (opcional)
                  </label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Ej: Palermo, CABA"
                    className="w-full bg-obsidian/60 border border-amber/20 rounded-xl px-4 py-3 text-cool-white text-sm placeholder:text-cool-white-60 focus:outline-none focus:border-amber focus:ring-1 focus:ring-amber transition-colors"
                  />
                </Field>
              </div>
            </div>

            <div className="relative p-8 md:p-12 bg-obsidian/40 border-t lg:border-t-0 lg:border-l border-amber/10 flex flex-col">
              <div className="text-xs font-mono text-amber tracking-widest uppercase mb-3">
                Vista previa del mensaje
              </div>

              <div className="flex-1 rounded-2xl bg-obsidian/60 border border-amber/10 p-5 font-mono text-sm text-cool-white-60 leading-relaxed whitespace-pre-line">
                {message}
              </div>

              <button
                onClick={handleSubmit}
                className="hidden"
                aria-hidden
                tabIndex={-1}
              />

              <a
                href={buildWhatsAppUrl(message)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleSubmit}
                className={`mt-6 w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full font-semibold transition-all ${
                  submitted
                    ? "bg-emerald-500 text-white"
                    : "bg-amber text-obsidian hover:bg-amber-400 hover:shadow-[0_0_32px_rgba(255,184,0,0.5)]"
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

              <p className="mt-3 text-center text-xs text-cool-white-60">
                Te redirige a WhatsApp con el mensaje ya cargado.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div>
      <div className="flex items-center gap-2 text-amber mb-1">{icon}</div>
      {children}
    </div>
  );
}
