"use client";

import { motion } from "framer-motion";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Cell,
} from "recharts";
import {
  BarChart3,
  Sparkles,
  ArrowDown,
} from "lucide-react";
import { COURSE_NAME } from "@/lib/constants";
import {
  formatBRL,
  formatNumber,
  getProjection,
} from "@/lib/projections";
import { OfferSection } from "./OfferSection";

type ResultsSectionProps = {
  revenueId?: string;
};

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.08 * i,
      duration: 0.4,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

export function ResultsSection({ revenueId }: ResultsSectionProps) {
  const projection = getProjection(revenueId);

  const visitsData = [
    {
      name: "Hoje",
      value: projection.currentVisits,
      label: formatNumber(projection.currentVisits),
    },
    {
      name: "Com o Método",
      value: projection.potentialVisits,
      label: formatNumber(projection.potentialVisits),
    },
  ];

  const revenueData = [
    {
      name: "Hoje",
      value: projection.currentRevenue,
      label: formatBRL(projection.currentRevenue),
    },
    {
      name: "Potencial",
      value: projection.potentialRevenue,
      label: formatBRL(projection.potentialRevenue),
    },
  ];

  return (
    <div className="mx-auto flex w-full max-w-lg flex-col gap-6 pb-4">
      {/* Header */}
      <motion.div
        custom={0}
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        className="text-center"
      >
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-success-50">
          <Sparkles className="h-7 w-7 text-success-500" strokeWidth={2} />
        </div>
        <h1 className="text-balance text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Seu diagnóstico está pronto!
        </h1>
        <p className="mx-auto mt-3 max-w-md text-pretty text-[15px] leading-relaxed text-slate-500">
          Com base nas respostas que você informou, encontramos uma das maiores
          oportunidades de crescimento da sua loja.
        </p>
      </motion.div>

      {/* Growth potential card */}
      <motion.div
        custom={1}
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        className="overflow-hidden rounded-3xl border border-slate-100 bg-white p-5 shadow-xl shadow-slate-200/50 sm:p-6"
      >
        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50">
            <BarChart3 className="h-5 w-5 text-brand-600" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Potencial estimado de crescimento
            </h2>
            <p className="text-xs text-slate-400">Simulação ilustrativa</p>
          </div>
        </div>

        {/* Visits comparison */}
        <div className="mb-6">
          <p className="mb-3 text-sm font-semibold text-slate-700">
            Visitas estimadas
          </p>
          <MetricRow
            currentLabel="Hoje"
            currentValue={`${formatNumber(projection.currentVisits)} visitas`}
            potentialLabel="Aplicando o Método Multiplicador de Visitas™"
            potentialValue={`${formatNumber(projection.potentialVisits)} visitas`}
          />
          <div className="mt-4 h-44 w-full sm:h-48">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={visitsData}
                margin={{ top: 8, right: 8, left: -12, bottom: 0 }}
                barCategoryGap="28%"
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#e2e8f0"
                />
                <XAxis
                  dataKey="name"
                  tick={{ fill: "#64748b", fontSize: 12, fontWeight: 500 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: "#94a3b8", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) =>
                    v >= 1000 ? `${(v / 1000).toFixed(v % 1000 === 0 ? 0 : 1)}k` : String(v)
                  }
                />
                <Tooltip
                  cursor={{ fill: "rgba(37,99,235,0.04)" }}
                  contentStyle={{
                    borderRadius: 12,
                    border: "1px solid #e2e8f0",
                    boxShadow: "0 8px 24px rgba(15,23,42,0.08)",
                    fontSize: 13,
                  }}
                  formatter={(value) => [
                    `${formatNumber(Number(value))} visitas`,
                    "Visitas",
                  ]}
                />
                <Bar
                  dataKey="value"
                  radius={[12, 12, 4, 4]}
                  animationDuration={900}
                  animationEasing="ease-out"
                >
                  {visitsData.map((_, index) => (
                    <Cell
                      key={`visits-${index}`}
                      fill={index === 0 ? "#93c5fd" : "#2563EB"}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="mb-2 h-px w-full bg-slate-100" />

        {/* Revenue comparison */}
        <div className="mt-5">
          <p className="mb-3 text-sm font-semibold text-slate-700">
            Faturamento estimado
          </p>
          <MetricRow
            currentLabel="Hoje"
            currentValue={formatBRL(projection.currentRevenue)}
            potentialLabel="Potencial"
            potentialValue={formatBRL(projection.potentialRevenue)}
          />
          <div className="mt-4 h-44 w-full sm:h-48">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={revenueData}
                margin={{ top: 8, right: 8, left: -12, bottom: 0 }}
                barCategoryGap="28%"
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#e2e8f0"
                />
                <XAxis
                  dataKey="name"
                  tick={{ fill: "#64748b", fontSize: 12, fontWeight: 500 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: "#94a3b8", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) =>
                    v >= 1000 ? `${Math.round(v / 1000)}k` : String(v)
                  }
                />
                <Tooltip
                  cursor={{ fill: "rgba(37,99,235,0.04)" }}
                  contentStyle={{
                    borderRadius: 12,
                    border: "1px solid #e2e8f0",
                    boxShadow: "0 8px 24px rgba(15,23,42,0.08)",
                    fontSize: 13,
                  }}
                  formatter={(value) => [formatBRL(Number(value)), "Faturamento"]}
                />
                <Bar
                  dataKey="value"
                  radius={[12, 12, 4, 4]}
                  animationDuration={1100}
                  animationEasing="ease-out"
                >
                  {revenueData.map((_, index) => (
                    <Cell
                      key={`rev-${index}`}
                      fill={index === 0 ? "#93c5fd" : "#2563EB"}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <p className="mt-4 text-[11px] leading-relaxed text-slate-400">
          Simulação ilustrativa baseada nas respostas informadas e considerando
          que o volume de visitas dobre mantendo a mesma taxa de conversão. Os
          resultados reais dependem de fatores como produto, preço, concorrência
          e execução.
        </p>
      </motion.div>

      {/* Insight card */}
      <motion.div
        custom={2}
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        className="rounded-3xl bg-gradient-to-br from-brand-600 to-brand-700 p-6 text-white shadow-xl shadow-brand-600/25"
      >
        <h2 className="text-lg font-bold">O que identificamos</h2>
        <div className="mt-3 space-y-3 text-[14px] leading-relaxed text-brand-50">
          <p>
            Sua loja possui potencial para receber muito mais visitantes.
          </p>
          <p>
            Quanto maior a exposição dos seus anúncios, maiores tendem a ser as
            oportunidades de venda.
          </p>
          <p className="font-medium text-white">
            Foi exatamente para resolver esse problema que criamos o{" "}
            {COURSE_NAME}.
          </p>
        </div>
      </motion.div>

      {/* Premium offer */}
      <OfferSection />
    </div>
  );
}

function MetricRow({
  currentLabel,
  currentValue,
  potentialLabel,
  potentialValue,
}: {
  currentLabel: string;
  currentValue: string;
  potentialLabel: string;
  potentialValue: string;
}) {
  return (
    <div className="flex flex-col items-center gap-1.5 rounded-2xl bg-slate-50 px-4 py-3">
      <div className="text-center">
        <p className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
          {currentLabel}
        </p>
        <p className="text-sm font-semibold text-slate-600">{currentValue}</p>
      </div>
      <ArrowDown className="h-4 w-4 text-brand-400" />
      <div className="text-center">
        <p className="text-[11px] font-medium uppercase tracking-wide text-brand-500">
          {potentialLabel}
        </p>
        <p className="text-base font-bold text-brand-700">{potentialValue}</p>
      </div>
    </div>
  );
}
