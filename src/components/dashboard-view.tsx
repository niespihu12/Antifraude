"use client";

import { motion } from "framer-motion";
import {
  Activity,
  Clock,
  GitBranch,
  MessageCircle,
  PieChart,
  type LucideIcon,
} from "lucide-react";

import { ActivityLog } from "@/components/activity-log";
import { AlertPipeline } from "@/components/alert-pipeline";
import { AlertsTable } from "@/components/alerts-table";
import { BeforeAfterComparison } from "@/components/before-after-comparison";
import { GlobalFilters } from "@/components/global-filters";
import { KpiCards } from "@/components/kpi-cards";
import { StateDistributionCard } from "@/components/state-distribution-card";
import { MontajeEscena } from "@/ux-base/vista";

function RevealSection({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.section
      className={className}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      {children}
    </motion.section>
  );
}

function ViewEyebrow({
  icon: Icon,
  title,
  subtitle,
  principal = false,
}: {
  icon: LucideIcon;
  title: string;
  subtitle: string;
  /** El título principal de la vista es el único h1; los demás son h2 con el mismo aspecto. */
  principal?: boolean;
}) {
  const Titulo = principal ? "h1" : "h2";
  return (
    <div className="mb-4 flex items-start gap-3">
      <div className="mt-0.5 flex size-8 items-center justify-center rounded-lg bg-blue-100 text-bdb-blue">
        <Icon className="size-4" aria-hidden />
      </div>
      <div>
        <Titulo className="text-subtitulo font-semibold tracking-tight text-slate-900">{title}</Titulo>
        <p className="mt-1 text-etiqueta uppercase tracking-wider text-slate-500">
          {subtitle}
        </p>
      </div>
    </div>
  );
}

export function DashboardView() {
  return (
    <div className="space-y-5">
      <MontajeEscena />
      <RevealSection>
        <ViewEyebrow
          icon={GitBranch}
          principal
          title="El Viaje de una Alerta"
          subtitle="Resumen ejecutivo del flujo vivo, desde recepción hasta registro"
        />
        <AlertPipeline />
      </RevealSection>

      <RevealSection>
        <ViewEyebrow
          icon={Activity}
          title="Indicadores Operativos"
          subtitle="KPIs recalculados desde el SimulationContext"
        />
        <KpiCards />
      </RevealSection>

      <RevealSection>
        <div className="space-y-4">
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="mb-3 flex items-center gap-2">
              <input
                type="text"
                aria-label="Buscar alerta, franquicia o número"
                placeholder="Buscar alerta, franquicia, número..."
                className="flex-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-etiqueta-fuerte text-slate-900 placeholder:text-slate-500 focus:border-bdb-blue/50 focus:outline-none focus:ring-1 focus:ring-bdb-blue/30"
              />
            </div>
            <GlobalFilters compact />
          </div>
          <AlertsTable />

          <aside className="grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="mb-3 flex items-center gap-2">
                <PieChart className="size-4 text-bdb-blue" aria-hidden />
                <h2 className="text-etiqueta-fuerte font-semibold text-slate-900">% Distribución por Estado</h2>
              </div>
              <StateDistributionCard compact />
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="mb-3 flex items-center gap-2">
                <Clock className="size-4 text-bdb-blue" aria-hidden />
                <h2 className="text-etiqueta-fuerte font-semibold text-slate-900">Actividad Reciente</h2>
              </div>
              <div className="h-[200px] overflow-hidden">
                <ActivityLog compact />
              </div>
            </div>
          </aside>
        </div>
      </RevealSection>

      <RevealSection>
        <ViewEyebrow
          icon={MessageCircle}
          title="Impacto Ejecutivo"
          subtitle="Diferencias clave entre operación manual y automatizada"
        />
        <BeforeAfterComparison />
      </RevealSection>
    </div>
  );
}
