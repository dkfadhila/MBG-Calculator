"use client";

import { motion } from "framer-motion";
import { MBG_CONSTANTS, formatCompact, formatDecimal, formatIDR } from "@/lib/mbg";

const portionsPerSecond = MBG_CONSTANTS.perSecond / MBG_CONSTANTS.mbgUnitRupiah;
const portionsPerDay = MBG_CONSTANTS.dailyBudget / MBG_CONSTANTS.mbgUnitRupiah;
const apbnInMbg = MBG_CONSTANTS.apbn2026 / MBG_CONSTANTS.mbgUnitRupiah;
const educationInMbg = MBG_CONSTANTS.educationBudget / MBG_CONSTANTS.mbgUnitRupiah;

const cards = [
  {
    title: "1 detik MBG",
    text: `${formatDecimal(portionsPerSecond)} porsi makanan`,
    hint: `${formatIDR(MBG_CONSTANTS.perSecond)} mengalir tiap detik`
  },
  {
    title: "1 hari MBG",
    text: `${formatCompact(portionsPerDay)} porsi`,
    hint: `${formatIDR(MBG_CONSTANTS.baselineFoodDaily)} bahan + ${formatIDR(MBG_CONSTANTS.baselineOpsDaily)} operasional`
  },
  {
    title: "APBN 2026",
    text: `${formatCompact(apbnInMbg)} MBG`,
    hint: `${formatIDR(MBG_CONSTANTS.apbn2026)}`
  },
  {
    title: "Pendidikan",
    text: `${formatCompact(educationInMbg)} MBG`,
    hint: `${formatIDR(MBG_CONSTANTS.educationBudget)}`
  }
];

export function InsightsSection() {
  const annualCoverageRatio = MBG_CONSTANTS.annualBudgetAllocation / MBG_CONSTANTS.annualBudgetFullCoverage;

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6 }}
        className="space-y-4"
      >
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-700 dark:text-cyan-100">
            Additional Insights
          </p>
          <h3 className="mt-1 text-2xl font-black tracking-tight text-slate-900 dark:text-slate-100">
            Skala anggaran jadi lebih kebayang
          </h3>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
            Full coverage setahun setara {formatIDR(MBG_CONSTANTS.annualBudgetFullCoverage)}. Alokasi tahunan{" "}
            {formatIDR(MBG_CONSTANTS.annualBudgetAllocation)} saat ini setara {formatDecimal(annualCoverageRatio * 100)}%
            coverage full-year.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="rounded-2xl border border-white/45 bg-white/65 p-4 shadow-soft backdrop-blur-xl dark:border-cyan-400/20 dark:bg-slate-900/55"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-cyan-100/75">
                {card.title}
              </p>
              <p className="mt-2 text-xl font-black text-slate-900 dark:text-slate-100">{card.text}</p>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">{card.hint}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
