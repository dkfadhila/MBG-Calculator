"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { AnimatedNumber } from "@/components/animated-number";
import { MBG_CONSTANTS, formatCompact, formatDecimal, formatIDR, formatPercent } from "@/lib/mbg";

const rates = [
  { label: "per second", value: MBG_CONSTANTS.perSecond },
  { label: "per minute", value: MBG_CONSTANTS.perMinute },
  { label: "per hour", value: MBG_CONSTANTS.perHour },
  { label: "per day", value: MBG_CONSTANTS.dailyBudget }
];

export function LiveCounter() {
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setElapsed((prev) => prev + 1);
    }, 1_000);
    return () => window.clearInterval(timer);
  }, []);

  const rupiahFlow = elapsed * MBG_CONSTANTS.perSecond;
  const mbgFlow = rupiahFlow / MBG_CONSTANTS.mbgUnitRupiah;

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-2 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55 }}
        className="rounded-3xl border border-white/40 bg-white/60 p-5 shadow-soft backdrop-blur-xl dark:border-cyan-400/20 dark:bg-slate-900/60 sm:p-6"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-700 dark:text-cyan-100">Live MBG Flow</p>
        <div className="mt-2 grid gap-4 lg:grid-cols-[1fr_1.1fr]">
          <div className="rounded-2xl border border-white/45 bg-gradient-to-br from-cyan-100/60 via-white/40 to-blue-100/45 p-4 dark:border-cyan-400/20 dark:from-cyan-900/20 dark:via-slate-900/50 dark:to-blue-900/20">
            <p className="text-xs text-slate-600 dark:text-slate-300">Counter sejak halaman dibuka</p>
            <AnimatedNumber
              value={rupiahFlow}
              formatter={(value) => formatIDR(value)}
              className="mt-1 block text-2xl font-black tracking-tight text-slate-900 sm:text-3xl dark:text-slate-100"
            />
            <AnimatedNumber
              value={mbgFlow}
              formatter={(value) => `${formatDecimal(value)} MBG`}
              className="block text-sm font-semibold text-slate-600 dark:text-cyan-100/85"
            />
            <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-300">
              Baseline: {formatIDR(MBG_CONSTANTS.baselineFoodPerPortion)} bahan (
              {formatPercent(MBG_CONSTANTS.baselineFoodShare)}) + {formatIDR(MBG_CONSTANTS.baselineOpsPerPortion)} ops (
              {formatPercent(MBG_CONSTANTS.baselineOpsShare)})
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {rates.map((rate) => (
              <div
                key={rate.label}
                className="rounded-2xl border border-white/45 bg-white/70 p-3 dark:border-cyan-400/20 dark:bg-slate-950/45"
              >
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-cyan-100/75">
                  {rate.label}
                </p>
                <p className="mt-1 text-sm font-bold text-slate-800 dark:text-slate-100">{formatIDR(rate.value)}</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-300">
                  ≈ {formatCompact(rate.value / MBG_CONSTANTS.mbgUnitRupiah)} porsi
                </p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
