"use client";

import {
  Clock,
  Pause,
  Play,
  Presentation,
  Shield,
  Square,
} from "lucide-react";

import {
  useSimulation,
  type SimulationSpeed,
} from "@/context/simulation-context";
import { formatBogotaTime, formatNumber } from "@/lib/utils";
import { BotonPanelDemo, SeccionPanel } from "@/ux-base/PanelDemo";

const speedOptions: SimulationSpeed[] = [1, 2, 5, 10];

/** C3 · Controles de la simulación: viven en el panel «Controles de demo» (tecla D), no en la barra. */
export function ControlesSimulacion() {
  const {
    isRunning,
    lastTickAtMs,
    pauseSimulation,
    setSpeed,
    speed,
    startSimulation,
    stopSimulation,
    tick,
  } = useSimulation();

  return (
    <>
      <SeccionPanel titulo="Reproducción">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={isRunning ? pauseSimulation : startSimulation}
            className={`inline-flex items-center gap-2 rounded-lg px-3 py-2 text-etiqueta-fuerte font-medium transition-all ${
              isRunning
                ? "bg-emerald-100 text-emerald-800 hover:bg-emerald-200"
                : "bg-amber-100 text-amber-800 hover:bg-amber-200"
            }`}
            aria-label={isRunning ? "Pausar simulación" : "Iniciar simulación"}
          >
            {isRunning ? (
              <Pause className="size-4 fill-current" aria-hidden />
            ) : (
              <Play className="size-4 fill-current" aria-hidden />
            )}
            {isRunning ? "Pausar" : "Iniciar"}
          </button>
          <button
            type="button"
            onClick={stopSimulation}
            className="inline-flex items-center gap-2 rounded-lg bg-red-100 px-3 py-2 text-etiqueta-fuerte font-medium text-bdb-red transition-all hover:bg-red-200"
            aria-label="Detener simulación"
          >
            <Square className="size-4 fill-current" aria-hidden />
            Detener
          </button>
        </div>
      </SeccionPanel>

      <SeccionPanel titulo="Velocidad">
        <div role="group" aria-label="Velocidad de la simulación" className="flex w-fit items-center gap-1 rounded-lg bg-slate-100 p-1">
          {speedOptions.map((option) => {
            const active = speed === option;

            return (
              <button
                key={option}
                type="button"
                onClick={() => setSpeed(option)}
                aria-pressed={active}
                className={`rounded px-3 py-1.5 text-etiqueta-fuerte font-medium transition-all ${
                  active
                    ? "bg-bdb-blue text-white"
                    : "text-slate-600 hover:bg-slate-200 hover:text-slate-900"
                }`}
              >
                <span className="cifra">{option}x</span>
              </button>
            );
          })}
        </div>
      </SeccionPanel>

      <SeccionPanel titulo="Reloj de la simulación">
        <div className="flex items-center gap-3">
          <Clock className="size-4 text-slate-500" aria-hidden />
          <div>
            <div className="cifra font-mono-jetbrains text-texto text-slate-700" suppressHydrationWarning>
              {formatBogotaTime(lastTickAtMs, { hour12: false })}
            </div>
            <div className="cifra font-mono-jetbrains text-etiqueta text-slate-500">
              Tick #{formatNumber(tick)}
            </div>
          </div>
        </div>
      </SeccionPanel>
    </>
  );
}

export function Header({
  onPresentationMode,
}: {
  onPresentationMode?: () => void;
}) {
  const { isRunning, speed } = useSimulation();

  return (
    <header className="fixed top-0 z-50 h-14 w-full border-b border-slate-200 bg-white px-4 shadow-sm lg:px-6">
      <div className="mx-auto flex h-full w-full max-w-7xl items-center gap-4">
        <div className="flex min-w-0 shrink items-center gap-3">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-blue-100 text-bdb-blue">
            <Shield className="size-5" aria-hidden />
          </div>
          <div className="hidden min-w-0 leading-tight sm:block">
            <p className="truncate text-subtitulo font-bold tracking-tight text-bdb-blue" title="Centro de Operaciones Antifraude">
              Centro de Operaciones Antifraude
            </p>
            <p className="truncate text-etiqueta text-slate-500">Automatización inteligente de alertas</p>
          </div>
        </div>

        <div className="hidden shrink-0 items-center justify-center xl:flex">
          <div className="badge-compact inline-flex items-center gap-2 rounded border border-emerald-200 bg-emerald-100 uppercase text-emerald-700">
            <span className="size-2 animate-pulse-soft rounded-full bg-emerald-600" aria-hidden />
            Operación <span className="cifra font-mono-jetbrains">24/7</span>
          </div>
        </div>

        <div className="flex min-w-0 flex-1 items-center justify-end gap-2">
          <span
            className={`badge-compact inline-flex shrink-0 items-center gap-1.5 rounded ${
              isRunning ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"
            }`}
            role="status"
          >
            {isRunning ? "En vivo" : "En pausa"} · <span className="cifra font-mono-jetbrains">{speed}x</span>
          </span>

          <BotonPanelDemo claro className="shrink-0" />

          <button
            type="button"
            onClick={onPresentationMode}
            className="hidden shrink-0 items-center gap-2 rounded-lg border border-slate-300 bg-slate-100 px-3 py-1.5 text-etiqueta text-slate-700 transition-all hover:bg-slate-200 lg:flex"
          >
            <Presentation className="size-4" aria-hidden />
            Modo Presentación
          </button>
        </div>
      </div>
    </header>
  );
}
