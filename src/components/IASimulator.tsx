import { useCallback, useRef, useState } from "react";
import {
  UploadCloud,
  Loader2,
  Cpu,
  ScanLine,
  AlertTriangle,
  CheckCircle2,
  Camera,
  Eye,
  ArrowRight,
  RefreshCw,
  X,
} from "lucide-react";
import { buildWhatsAppUrl } from "../lib/constants";

type Status = "idle" | "dragging" | "analyzing" | "done";

type AnalysisResult = {
  blindSpots: number;
  accessPoints: number;
  recommendation: string;
  cameraType: string;
  confidence: number;
};

const SAMPLE_RESULT: AnalysisResult = {
  blindSpots: 2,
  accessPoints: 3,
  recommendation: "Domo Exterior 4K con visión nocturna y amplio ángulo de cobertura",
  cameraType: "Domo Exterior 4K",
  confidence: 94,
};

export default function IASimulator() {
  const [status, setStatus] = useState<Status>("idle");
  const [preview, setPreview] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  };

  const handleFile = useCallback((file: File) => {
    if (!file.type.startsWith("image/")) return;
    const url = URL.createObjectURL(file);
    setPreview(url);
    setStatus("analyzing");
    setProgress(0);
    setResult(null);

    const progressTimer = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(progressTimer);
          return 100;
        }
        return p + 2;
      });
    }, 60);
    timersRef.current.push(progressTimer as unknown as ReturnType<typeof setTimeout>);

    const doneTimer = setTimeout(() => {
      setStatus("done");
      setResult(SAMPLE_RESULT);
    }, 3000);
    timersRef.current.push(doneTimer);
  }, []);

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file);
  };

  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  const reset = () => {
    clearTimers();
    if (preview) URL.revokeObjectURL(preview);
    setPreview(null);
    setStatus("idle");
    setProgress(0);
    setResult(null);
  };

  const quoteMessage = result
    ? `Hola ALERT SEGURIDAD, realicé el análisis de perímetro de protección en su web. Resultado: ${result.blindSpots} puntos ciegos detectados en ${result.accessPoints} accesos principales. Recomendación: ${result.cameraType}. Quiero cotizar este diseño.`
    : "";

  return (
    <section id="ia-simulator" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber/8 rounded-full blur-3xl" />

      <div className="relative max-w-5xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber/30 bg-amber/5 mb-5">
            <Cpu className="w-3.5 h-3.5 text-amber" />
            <span className="text-xs font-mono text-amber tracking-widest uppercase">Módulo Interactivo</span>
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-cool-white leading-tight text-balance">
            Diseño de <span className="text-gradient-amber">perímetro de protección</span>
          </h2>
          <p className="mt-4 text-cool-white-60 text-lg max-w-2xl mx-auto">
            Subí una foto de tu propiedad y nuestra IA detectará puntos ciegos y te recomendará la mejor solución.
          </p>
        </div>

        <div className="relative rounded-3xl bg-tactical border border-amber/10 card-glow overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber to-transparent" />

          {status === "idle" && (
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragging(true);
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={onDrop}
              onClick={() => inputRef.current?.click()}
              className={`m-6 md:m-8 aspect-[16/9] rounded-2xl border-2 border-dashed flex flex-col items-center justify-center cursor-pointer transition-all duration-300 ${
                dragging
                  ? "border-amber bg-amber/10 scale-[1.01]"
                  : "border-amber/20 hover:border-amber/50 hover:bg-amber/5"
              }`}
            >
              <div className="relative">
                <div className="absolute inset-0 blur-xl bg-amber/20 rounded-full" />
                <UploadCloud className="relative w-16 h-16 text-amber animate-float" strokeWidth={1.4} />
              </div>
              <p className="mt-5 font-display text-xl font-semibold text-cool-white">
                Arrastrá una imagen aquí
              </p>
              <p className="mt-1 text-sm text-cool-white-60">
                o hacé clic para seleccionar un archivo
              </p>
              <div className="mt-5 flex items-center gap-2 text-xs text-cool-white-60 font-mono">
                <span className="px-2 py-1 rounded bg-obsidian/60 border border-amber/10">JPG</span>
                <span className="px-2 py-1 rounded bg-obsidian/60 border border-amber/10">PNG</span>
                <span className="px-2 py-1 rounded bg-obsidian/60 border border-amber/10">MAX 10MB</span>
              </div>
              <input
                ref={inputRef}
                type="file"
                accept="image/*"
                onChange={onInputChange}
                className="hidden"
              />
            </div>
          )}

          {(status === "analyzing" || status === "done") && preview && (
            <div className="relative m-6 md:m-8">
              <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-amber/20 bg-obsidian">
                <img src={preview} alt="Análisis" className="w-full h-full object-cover" />

                {status === "analyzing" && (
                  <>
                    <div className="absolute inset-0 bg-obsidian/40 backdrop-blur-[2px]" />
                    <div className="absolute inset-0 overflow-hidden">
                      <div className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-amber to-transparent shadow-[0_0_20px_rgba(255,184,0,0.8)] animate-scan" />
                    </div>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <div className="px-6 py-4 rounded-2xl bg-obsidian/80 backdrop-blur-md border border-amber/30">
                        <div className="flex items-center gap-3">
                          <Loader2 className="w-5 h-5 text-amber animate-spin" />
                          <span className="font-mono text-sm text-amber tracking-wider">
                            ANALIZANDO PERÍMETRO...
                          </span>
                        </div>
                        <div className="mt-3 w-56 h-1 rounded-full bg-amber/10 overflow-hidden">
                          <div
                            className="h-full bg-amber transition-all duration-100"
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                        <div className="mt-1.5 text-right text-xs font-mono text-cool-white-60">
                          {progress}%
                        </div>
                      </div>
                    </div>
                  </>
                )}

                {status === "done" && (
                  <>
                    <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/30 to-transparent" />
                    <DetectionMarker top="22%" left="18%" label="Punto ciego" />
                    <DetectionMarker top="68%" left="74%" label="Acceso principal" />
                    <DetectionMarker top="48%" left="46%" label="Cobertura óptima" type="ok" />
                  </>
                )}
              </div>

              {status === "done" && result && (
                <div className="mt-6 animate-fade-up">
                  <div className="flex items-start gap-3 p-4 rounded-xl bg-obsidian/60 border border-amber/20">
                    <CheckCircle2 className="w-6 h-6 text-amber flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <div className="font-display font-bold text-cool-white">
                        Análisis completado
                      </div>
                      <p className="text-sm text-cool-white-60 mt-1">
                        Se detectaron <span className="text-amber font-semibold">{result.blindSpots} puntos ciegos</span> en accesos principales.
                        Recomendación: <span className="text-amber font-semibold">{result.cameraType}</span>.
                      </p>
                    </div>
                    <button
                      onClick={reset}
                      className="p-2 rounded-lg hover:bg-amber/10 text-cool-white-60 hover:text-amber transition-colors"
                      aria-label="Reiniciar"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="mt-4 grid sm:grid-cols-3 gap-3">
                    <ResultStat icon={<Eye className="w-4 h-4" />} label="Puntos ciegos" value={String(result.blindSpots)} />
                    <ResultStat icon={<Camera className="w-4 h-4" />} label="Cámara sugerida" value={result.cameraType} />
                    <ResultStat icon={<ScanLine className="w-4 h-4" />} label="Confianza IA" value={`${result.confidence}%`} />
                  </div>

                  <div className="mt-5 flex flex-col sm:flex-row gap-3">
                    <a
                      href={buildWhatsAppUrl(quoteMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-amber text-obsidian font-semibold hover:bg-amber-400 transition-all hover:shadow-[0_0_24px_rgba(255,184,0,0.4)]"
                    >
                      Cotizar este diseño por WhatsApp
                      <ArrowRight className="w-4 h-4" />
                    </a>
                    <button
                      onClick={reset}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-amber/30 text-cool-white font-semibold hover:bg-amber/10 transition-all"
                    >
                      <RefreshCw className="w-4 h-4" />
                      Analizar otra
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {status === "idle" && (
            <div className="px-8 pb-8 grid sm:grid-cols-3 gap-3">
              <Feature icon={<ScanLine className="w-4 h-4" />} text="Detección de puntos ciegos" />
              <Feature icon={<Camera className="w-4 h-4" />} text="Recomendación de equipos" />
              <Feature icon={<AlertTriangle className="w-4 h-4" />} text="Análisis de accesos" />
            </div>
          )}
        </div>

        <p className="mt-4 text-center text-xs text-cool-white-60 font-mono">
          * Análisis demostrativo. Para un estudio profesional, coordiná una visita sin cargo.
        </p>
      </div>
    </section>
  );
}

function DetectionMarker({
  top,
  left,
  label,
  type = "warning",
}: {
  top: string;
  left: string;
  label: string;
  type?: "warning" | "ok";
}) {
  const color = type === "ok" ? "border-emerald-400 text-emerald-400" : "border-amber text-amber";
  return (
    <div
      className="absolute -translate-x-1/2 -translate-y-1/2 animate-fade-in"
      style={{ top, left }}
    >
      <div className={`relative w-8 h-8 rounded-full border-2 ${color} flex items-center justify-center`}>
        <div className={`w-2 h-2 rounded-full ${type === "ok" ? "bg-emerald-400" : "bg-amber"} animate-ping`} />
        <div className={`absolute -inset-1 rounded-full border ${color} opacity-30`} />
      </div>
      <div className="absolute top-9 left-1/2 -translate-x-1/2 whitespace-nowrap px-2 py-0.5 rounded bg-obsidian/90 border border-amber/30 text-[10px] font-mono text-amber">
        {label}
      </div>
    </div>
  );
}

function ResultStat({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="p-3 rounded-xl bg-obsidian/60 border border-amber/10">
      <div className="flex items-center gap-2 text-amber mb-1">{icon}</div>
      <div className="text-[10px] uppercase tracking-wider text-cool-white-60">{label}</div>
      <div className="text-sm font-semibold text-cool-white mt-0.5">{value}</div>
    </div>
  );
}

function Feature({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <div className="flex items-center gap-2 text-xs text-cool-white-60">
      <span className="text-amber">{icon}</span>
      {text}
    </div>
  );
}
