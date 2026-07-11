"use client";

import { motion } from "framer-motion";
import {
  Check,
  Shield,
  ShieldCheck,
  Infinity,
  Zap,
  MonitorPlay,
  Rocket,
  TrendingUp,
  Gift,
  Flame,
} from "lucide-react";
import {
  CHECKOUT_URL,
  COURSE_NAME,
  COURSE_OLD_PRICE,
  COURSE_PRICE,
} from "@/lib/constants";
import { PrimaryButton } from "./PrimaryButton";

const LEARN_ITEMS = [
  {
    title: "Método Multiplicador de Visitas™",
    description: "Aprenda toda a estratégia passo a passo.",
  },
  {
    title: "Como aumentar a exposição dos anúncios",
    description: "Faça seus produtos aparecerem para mais compradores.",
  },
  {
    title: "Como gerar mais visitas sem anúncios pagos",
    description: "Utilizando estratégias orgânicas.",
  },
  {
    title: "Como criar mais oportunidades de venda",
    description:
      "Entenda como aumentar a quantidade de compradores chegando aos seus anúncios.",
  },
  {
    title: "Estudos de caso",
    description: "Veja exemplos práticos da estratégia sendo aplicada.",
  },
  {
    title: "Atualizações futuras",
    description: "Receba todas as melhorias sem custo adicional.",
  },
  {
    title: "Acesso imediato",
    description: "Comece hoje mesmo.",
  },
];

const STORE_CHANGES = [
  "Mais exposição para seus anúncios.",
  "Mais visitantes chegando na sua loja.",
  "Mais oportunidades de venda.",
  "Menor dependência de anúncios pagos.",
  "Estratégia pensada para quem deseja escalar o faturamento.",
];

const BONUSES = [
  { icon: Infinity, label: "Atualizações Vitalícias" },
  { icon: Zap, label: "Acesso Imediato" },
  { icon: MonitorPlay, label: "Conteúdo 100% Online" },
  { icon: ShieldCheck, label: "Garantia de 7 dias" },
];

const PRICE_PERKS = [
  "Acesso imediato",
  "Atualizações futuras",
  "Garantia de 7 dias",
];

const scrollReveal = {
  hidden: { opacity: 0, y: 24, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

const viewport = { once: true, amount: 0.2 };

export function OfferSection() {
  return (
    <div className="flex flex-col gap-6">
      {/* Section 1 — What you'll learn */}
      <motion.div
        variants={scrollReveal}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        className="rounded-3xl border border-slate-100 bg-white p-5 shadow-xl shadow-slate-200/50 sm:p-6"
      >
        <div className="mb-2 flex items-start gap-2.5">
          <Rocket className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
          <h2 className="text-balance text-lg font-bold leading-snug text-slate-900 sm:text-xl">
            O que você vai aprender dentro do {COURSE_NAME}
          </h2>
        </div>
        <p className="mb-5 text-pretty text-[14px] leading-relaxed text-slate-500">
          Você terá acesso ao método que utilizo para aumentar a exposição dos
          anúncios, gerar mais visitas e criar mais oportunidades de venda no
          Mercado Livre sem depender de anúncios pagos.
        </p>

        <div className="flex flex-col gap-2.5">
          {LEARN_ITEMS.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={viewport}
              transition={{ delay: index * 0.05, duration: 0.35 }}
              className="flex gap-3 rounded-2xl border border-slate-100 bg-slate-50/80 px-4 py-3.5"
            >
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-success-500 text-white">
                <Check className="h-3.5 w-3.5" strokeWidth={3} />
              </span>
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  {item.title}
                </p>
                <p className="mt-0.5 text-[13px] leading-relaxed text-slate-500">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Section 2 — What can change */}
      <motion.div
        variants={scrollReveal}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        className="rounded-3xl bg-gradient-to-br from-brand-600 to-brand-700 p-6 text-white shadow-xl shadow-brand-600/25"
      >
        <div className="mb-4 flex items-center gap-2.5">
          <TrendingUp className="h-5 w-5 shrink-0 text-brand-100" />
          <h2 className="text-lg font-bold">O que pode mudar na sua loja</h2>
        </div>
        <ul className="space-y-3">
          {STORE_CHANGES.map((item) => (
            <li key={item} className="flex items-start gap-3">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/20">
                <Check className="h-3 w-3 text-white" strokeWidth={3} />
              </span>
              <span className="text-[14px] leading-relaxed text-brand-50">
                {item}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-[11px] leading-relaxed text-brand-200/90">
          Os resultados variam conforme fatores como nicho, concorrência,
          produto, preço e execução da estratégia.
        </p>
      </motion.div>

      {/* Section 3 — Bonuses */}
      <motion.div
        variants={scrollReveal}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
      >
        <div className="mb-3 flex items-center gap-2">
          <Gift className="h-5 w-5 text-brand-600" />
          <h2 className="text-base font-bold text-slate-900">
            Você também recebe
          </h2>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          {BONUSES.map((bonus, index) => {
            const Icon = bonus.icon;
            return (
              <motion.div
                key={bonus.label}
                initial={{ opacity: 0, scale: 0.94 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={viewport}
                transition={{ delay: index * 0.06, duration: 0.35 }}
                className="flex flex-col items-center gap-2 rounded-2xl border border-slate-100 bg-white px-3 py-4 text-center shadow-sm"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50">
                  <Icon className="h-5 w-5 text-brand-600" strokeWidth={2} />
                </span>
                <span className="text-[12px] font-semibold leading-snug text-slate-700 sm:text-[13px]">
                  {bonus.label}
                </span>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Section 4 — Price card */}
      <motion.div
        variants={scrollReveal}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        className="overflow-hidden rounded-3xl border-2 border-brand-500 bg-white shadow-xl shadow-brand-600/10"
      >
        <div className="flex justify-center bg-gradient-to-r from-brand-600 to-brand-700 px-4 py-2.5">
          <span className="inline-flex items-center gap-1.5 text-sm font-bold text-white">
            <Flame className="h-4 w-4" />
            Oferta de Lançamento
          </span>
        </div>

        <div className="px-5 py-7 text-center sm:px-7">
          <p className="text-sm text-slate-400 line-through">
            De R${COURSE_OLD_PRICE}
          </p>
          <div className="mt-1 flex items-end justify-center gap-1">
            <span className="mb-2 text-lg font-medium text-slate-500">R$</span>
            <span className="text-5xl font-extrabold tracking-tight text-slate-900 sm:text-6xl">
              {COURSE_PRICE}
            </span>
          </div>

          <div className="mt-3 space-y-0.5 text-sm text-slate-500">
            <p>Pagamento único.</p>
            <p>Sem mensalidades.</p>
            <p>Acesso vitalício.</p>
          </div>

          <div className="mx-auto mt-5 flex max-w-xs flex-col gap-2">
            {PRICE_PERKS.map((perk) => (
              <div
                key={perk}
                className="flex items-center justify-center gap-2 text-sm font-medium text-slate-700"
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-success-500 text-white">
                  <Check className="h-3 w-3" strokeWidth={3} />
                </span>
                {perk}
              </div>
            ))}
          </div>

          <p className="mx-auto mt-6 max-w-sm text-pretty text-[13px] leading-relaxed text-slate-500">
            Hoje você investe menos do que o valor de uma pizza para aprender
            uma estratégia que pode aumentar a exposição da sua loja e gerar
            mais oportunidades de venda.
          </p>

          <div className="mt-5">
            <motion.div whileHover={{ scale: 1.015 }} whileTap={{ scale: 0.985 }}>
              <PrimaryButton
                href={CHECKOUT_URL}
                className="text-[15px] leading-snug transition-shadow duration-300 hover:shadow-2xl hover:shadow-brand-600/30"
              >
                Quero aprender o Método Multiplicador de Visitas™
              </PrimaryButton>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Guarantee card */}
      <motion.div
        variants={scrollReveal}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        className="rounded-3xl border border-slate-100 bg-white p-5 shadow-lg shadow-slate-200/40 sm:p-6"
      >
        <div className="mb-3 flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-success-50">
            <Shield className="h-5 w-5 text-success-500" />
          </span>
          <h2 className="text-base font-bold text-slate-900">
            Garantia de 7 dias
          </h2>
        </div>
        <p className="text-[14px] leading-relaxed text-slate-500">
          Você pode acessar todo o conteúdo e avaliar se o treinamento faz
          sentido para a sua realidade. Caso não fique satisfeito, poderá
          solicitar o reembolso dentro do prazo da garantia.
        </p>
      </motion.div>
    </div>
  );
}
