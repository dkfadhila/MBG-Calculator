"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { MBG_CONSTANTS, formatCompact, formatDecimal, formatIDR } from "@/lib/mbg";

type ForecastPoint = {
  label: string;
  date: Date;
  dailyBudget: number;
  annualBudget: number;
  unitCost: number;
};

type MetricKey = "dailyBudget" | "annualBudget" | "unitCost";

const metricMeta: Record<MetricKey, { label: string; color: string }> = {
  dailyBudget: { label: "Daily Budget", color: "#0ea5e9" },
  annualBudget: { label: "Annual Budget", color: "#2563eb" },
  unitCost: { label: "MBG Unit Cost", color: "#d946ef" }
};

function formatMonth(date: Date): string {
  return new Intl.DateTimeFormat("id-ID", {
    month: "short",
    year: "numeric",
    timeZone: "UTC"
  }).format(date);
}

function monthShift(date: Date, step: number): Date {
  const shifted = new Date(date);
  shifted.setUTCMonth(shifted.getUTCMonth() + step);
  return shifted;
}

function buildForecast(annualInflationPercent: number): ForecastPoint[] {
  const start = new Date(Date.UTC(2026, 0, 1));
  const months = 61;
  const monthlyRate = Math.pow(1 + annualInflationPercent / 100, 1 / 12) - 1;

  return Array.from({ length: months }).map((_, index) => {
    const date = monthShift(start, index);
    const multiplier = Math.pow(1 + monthlyRate, index);
    const dailyBudget = MBG_CONSTANTS.dailyBudget * multiplier;
    const unitCost = MBG_CONSTANTS.mbgUnitRupiah * multiplier;

    return {
      label: formatMonth(date),
      date,
      dailyBudget,
      annualBudget: dailyBudget * 365,
      unitCost
    };
  });
}

function toPath(values: number[], width: number, height: number, pad: number): string {
  const min = Math.min(...values);
  const max = Math.max(...values);
  const scaleX = (index: number) => pad + (index / (values.length - 1)) * (width - pad * 2);
  const scaleY = (value: number) => {
    const safeRange = max - min || 1;
    return height - pad - ((value - min) / safeRange) * (height - pad * 2);
  };

  return values.map((value, index) => `${index === 0 ? "M" : "L"} ${scaleX(index)} ${scaleY(value)}`).join(" ");
}

function toArea(values: number[], width: number, height: number, pad: number): string {
  const linePath = toPath(values, width, height, pad);
  const startX = pad;
  const endX = width - pad;
  const baselineY = height - pad;
  return `${linePath} L ${endX} ${baselineY} L ${startX} ${baselineY} Z`;
}

export function PriceForecast() {
  const [inflationRate, setInflationRate] = useState(3.2);
  const [metric, setMetric] = useState<MetricKey>("dailyBudget");
  const [selectedIndex, setSelectedIndex] = useState(0);

  const data = buildForecast(inflationRate);
  const selected = data[selectedIndex];
  const values = data.map((point) => point[metric]);
  const first = data[0];
  const last = data[data.length - 1];
  const width = 960;
  const height = 340;
  const pad = 40;
  const linePath = toPath(values, width, height, pad);
  const areaPath = toArea(values, width, height, pad);
  const color = metricMeta[metric].color;

  const firstMetric = first[metric];
  const lastMetric = last[metric];
  const growth = ((lastMetric - firstMetric) / firstMetric) * 100;

  function formatMetric(value: number): string {
    if (metric === "unitCost") {
      return `${formatIDR(value)} / porsi`;
    }
    return formatIDR(value);
  }

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
      <div className="rounded-3xl border border-white/40 bg-white/65 p-5 shadow-soft backdrop-blur-xl dark:border-cyan-400/20 dark:bg-slate-900/65 sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-700 dark:text-cyan-100">
              Price Forecast
            </p>
            <h1 className="mt-1 text-3xl font-black tracking-tight text-slate-900 dark:text-slate-100">
              MBG 2026-2031 (inflasi Rupiah)
            </h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Proyeksi bulanan dari Januari 2026 sampai Januari 2031 dengan asumsi inflasi tahunan yang bisa diubah.
            </p>
          </div>
          <div className="rounded-2xl border border-white/45 bg-white/75 px-4 py-3 text-xs text-slate-600 dark:border-cyan-400/20 dark:bg-slate-950/45 dark:text-slate-300">
            <p>
              Baseline awal: {formatIDR(MBG_CONSTANTS.dailyBudget)} / hari ({formatIDR(MBG_CONSTANTS.mbgUnitRupiah)} per
              MBG)
            </p>
            <p className="mt-1">Angka ini forecast model, bukan angka resmi final.</p>
          </div>
        </div>

        <div className="mt-5 grid gap-4 lg:grid-cols-[1fr_2fr]">
          <div className="space-y-4 rounded-2xl border border-white/45 bg-white/70 p-4 dark:border-cyan-400/20 dark:bg-slate-950/45">
            <label className="block space-y-1">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-cyan-100/80">
                Inflasi tahunan (%)
              </span>
              <input
                type="number"
                min={0}
                max={15}
                step={0.1}
                value={inflationRate}
                onChange={(event) => setInflationRate(Number(event.target.value) || 0)}
                className="w-full rounded-xl border border-slate-200/70 bg-white/90 px-3 py-2 text-sm font-semibold text-slate-800 outline-none ring-cyan-300 transition focus:ring-2 dark:border-cyan-400/20 dark:bg-slate-900/65 dark:text-slate-100"
              />
            </label>
            <input
              type="range"
              min={0}
              max={15}
              step={0.1}
              value={inflationRate}
              onChange={(event) => setInflationRate(Number(event.target.value))}
              className="w-full accent-cyan-500"
            />

            <div className="grid grid-cols-3 gap-2">
              {(Object.keys(metricMeta) as MetricKey[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setMetric(key)}
                  className={`rounded-xl border px-2 py-2 text-[11px] font-semibold transition ${
                    metric === key
                      ? "border-cyan-400/20 bg-gradient-to-r from-cyan-500 to-blue-500 text-white"
                      : "border-white/45 bg-white/80 text-slate-600 dark:border-cyan-400/20 dark:bg-slate-900/65 dark:text-slate-300"
                  }`}
                >
                  {metricMeta[key].label}
                </button>
              ))}
            </div>

            <div className="rounded-xl border border-white/45 bg-white/80 p-3 dark:border-cyan-400/20 dark:bg-slate-900/65">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-cyan-100/80">
                Snapshot
              </p>
              <p className="mt-1 text-sm font-bold text-slate-900 dark:text-slate-100">{selected.label}</p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{formatMetric(selected[metric])}</p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-300">
                Growth vs Jan 2026: {formatDecimal(growth)}%
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-white/45 bg-white/70 p-3 dark:border-cyan-400/20 dark:bg-slate-950/45">
            <motion.svg
              viewBox={`0 0 ${width} ${height}`}
              className="h-[280px] w-full overflow-visible rounded-xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <path d={areaPath} fill={color} opacity={0.16} />
              <motion.path
                d={linePath}
                fill="none"
                stroke={color}
                strokeWidth={4}
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.1, ease: "easeOut" }}
              />
            </motion.svg>

            <div className="mt-2 flex items-center justify-between text-xs text-slate-500 dark:text-slate-300">
              <span>{first.label}</span>
              <span>{last.label}</span>
            </div>

            <input
              type="range"
              min={0}
              max={data.length - 1}
              step={1}
              value={selectedIndex}
              onChange={(event) => setSelectedIndex(Number(event.target.value))}
              className="mt-2 w-full accent-fuchsia-500"
            />
          </div>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-white/45 bg-white/75 p-4 dark:border-cyan-400/20 dark:bg-slate-950/45">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-cyan-100/80">
              Jan 2026
            </p>
            <p className="mt-1 text-lg font-black text-slate-900 dark:text-slate-100">{formatMetric(firstMetric)}</p>
          </div>
          <div className="rounded-2xl border border-white/45 bg-white/75 p-4 dark:border-cyan-400/20 dark:bg-slate-950/45">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-cyan-100/80">
              Jan 2031
            </p>
            <p className="mt-1 text-lg font-black text-slate-900 dark:text-slate-100">{formatMetric(lastMetric)}</p>
          </div>
          <div className="rounded-2xl border border-white/45 bg-white/75 p-4 dark:border-cyan-400/20 dark:bg-slate-950/45">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-cyan-100/80">
              Kenaikan 5 tahun
            </p>
            <p className="mt-1 text-lg font-black text-slate-900 dark:text-slate-100">{formatDecimal(growth)}%</p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-300">Setara {formatCompact(lastMetric / firstMetric)}x</p>
          </div>
        </div>
      </div>
    </section>
  );
}
