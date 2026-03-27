"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { AnimatedNumber } from "@/components/animated-number";
import { MBGParticles } from "@/components/mbg-particles";
import {
  MBG_CONSTANTS,
  calculateMBG,
  conversionMeta,
  ConversionType,
  formatDecimal,
  formatIDR,
  formatPercent,
  parseInteger,
  parseNumber,
  toInputIDR
} from "@/lib/mbg";

type FavoriteConversion = {
  id: string;
  type: ConversionType;
  primary: string;
  secondary: string;
  mbg: number;
};

const FAVORITES_KEY = "mbg-favorites";

function isConversionType(value: string | null): value is ConversionType {
  return value === "currency" || value === "rice" || value === "transport" || value === "custom";
}

export function ConverterCard() {
  const [type, setType] = useState<ConversionType>("currency");
  const [primaryInput, setPrimaryInput] = useState("10000");
  const [secondaryInput, setSecondaryInput] = useState("");
  const [burstKey, setBurstKey] = useState(0);
  const [shareStatus, setShareStatus] = useState("");
  const [favorites, setFavorites] = useState<FavoriteConversion[]>([]);
  const [showExplanation, setShowExplanation] = useState(true);
  const previousMbg = useRef(0);

  const meta = conversionMeta[type];
  const primaryValue = type === "currency" ? parseInteger(primaryInput) : parseNumber(primaryInput);
  const secondaryValue = meta.secondaryLabel
    ? parseInteger(secondaryInput || String(meta.secondaryDefault ?? 0))
    : undefined;
  const { rupiahValue, mbgValue } = calculateMBG({
    type,
    primary: primaryValue,
    secondary: secondaryValue
  });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const queryType = params.get("type");
    const queryPrimary = params.get("value");
    const querySecondary = params.get("secondary");

    if (isConversionType(queryType)) {
      setType(queryType);
      setPrimaryInput(queryPrimary ?? "");
      if (conversionMeta[queryType].secondaryLabel) {
        setSecondaryInput(querySecondary ?? String(conversionMeta[queryType].secondaryDefault ?? 0));
      } else {
        setSecondaryInput("");
      }
    }

    const stored = window.localStorage.getItem(FAVORITES_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored) as FavoriteConversion[];
        setFavorites(parsed.slice(0, 6));
      } catch {
        setFavorites([]);
      }
    }
  }, []);

  useEffect(() => {
    if (mbgValue > 0 && Math.abs(previousMbg.current - mbgValue) > 0.01) {
      setBurstKey((prev) => prev + 1);
    }
    previousMbg.current = mbgValue;
  }, [mbgValue]);

  function onTypeChange(nextType: ConversionType) {
    setType(nextType);
    setShareStatus("");
    setPrimaryInput(nextType === "currency" ? "10000" : "1");
    const secondaryDefault = conversionMeta[nextType].secondaryDefault;
    setSecondaryInput(secondaryDefault ? String(secondaryDefault) : "");
  }

  function onPrimaryChange(nextValue: string) {
    if (type === "currency") {
      setPrimaryInput(nextValue.replace(/[^\d]/g, ""));
      return;
    }
    setPrimaryInput(nextValue.replace(/[^0-9.]/g, ""));
  }

  function onSecondaryChange(nextValue: string) {
    setSecondaryInput(nextValue.replace(/[^\d]/g, ""));
  }

  async function onShare() {
    const params = new URLSearchParams({
      type,
      value: primaryInput || "0",
      secondary: secondaryInput || "0"
    });
    const url = `${window.location.origin}${window.location.pathname}?${params.toString()}`;
    try {
      await window.navigator.clipboard.writeText(url);
      setShareStatus("Link berhasil disalin.");
    } catch {
      setShareStatus("Clipboard tidak tersedia.");
    }
  }

  function onSaveFavorite() {
    const item: FavoriteConversion = {
      id: `${type}-${primaryInput}-${secondaryInput}-${Date.now()}`,
      type,
      primary: primaryInput,
      secondary: secondaryInput,
      mbg: mbgValue
    };
    const next = [item, ...favorites].slice(0, 6);
    setFavorites(next);
    window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(next));
  }

  function applyFavorite(item: FavoriteConversion) {
    setType(item.type);
    setPrimaryInput(item.primary);
    setSecondaryInput(item.secondary);
  }

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-3xl border border-white/40 bg-white/65 p-5 shadow-soft backdrop-blur-2xl dark:border-cyan-400/20 dark:bg-slate-900/65 sm:p-8"
      >
        <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-cyan-400 via-blue-500 to-fuchsia-500" />
        <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr] lg:items-start">
          <div className="space-y-5">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-100">
                MBG Converter
              </p>
              <h2 className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl dark:text-slate-100">
                Konversi ke MBG secara instan
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Pilih kategori, masukkan nilai, dan lihat hasil MBG secara real-time tanpa tombol submit.
              </p>
            </div>

            <div className="grid gap-4">
              <label className="space-y-1">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-cyan-100/80">
                  Tipe Konversi
                </span>
                <select
                  value={type}
                  onChange={(event) => onTypeChange(event.target.value as ConversionType)}
                  className="w-full rounded-2xl border border-slate-200/75 bg-white/85 px-4 py-3 text-sm font-medium text-slate-800 outline-none ring-cyan-300 transition focus:ring-2 dark:border-cyan-400/20 dark:bg-slate-950/50 dark:text-slate-100"
                >
                  {(Object.keys(conversionMeta) as ConversionType[]).map((key) => (
                    <option key={key} value={key}>
                      {conversionMeta[key].emoji} {conversionMeta[key].label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="space-y-1">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-cyan-100/80">
                  {meta.primaryLabel}
                </span>
                <input
                  value={type === "currency" ? toInputIDR(primaryInput) : primaryInput}
                  onChange={(event) => onPrimaryChange(event.target.value)}
                  inputMode="decimal"
                  placeholder={meta.primaryPlaceholder}
                  className="w-full rounded-2xl border border-slate-200/75 bg-white/85 px-4 py-3 text-sm font-medium text-slate-900 outline-none ring-cyan-300 transition focus:ring-2 dark:border-cyan-400/20 dark:bg-slate-950/50 dark:text-slate-100"
                />
              </label>

              {meta.secondaryLabel ? (
                <label className="space-y-1">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-cyan-100/80">
                    {meta.secondaryLabel}
                  </span>
                  <input
                    value={toInputIDR(secondaryInput)}
                    onChange={(event) => onSecondaryChange(event.target.value)}
                    inputMode="numeric"
                    placeholder={meta.secondaryPrefix ? `${meta.secondaryPrefix}0` : "0"}
                    className="w-full rounded-2xl border border-slate-200/75 bg-white/85 px-4 py-3 text-sm font-medium text-slate-900 outline-none ring-cyan-300 transition focus:ring-2 dark:border-cyan-400/20 dark:bg-slate-950/50 dark:text-slate-100"
                  />
                </label>
              ) : null}
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={onShare}
                className="rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 px-4 py-2 text-xs font-semibold text-white shadow-glow transition hover:scale-[1.02]"
              >
                Share result
              </button>
              <button
                type="button"
                onClick={onSaveFavorite}
                className="rounded-xl border border-slate-200/70 bg-white/80 px-4 py-2 text-xs font-semibold text-slate-700 transition hover:-translate-y-0.5 dark:border-cyan-400/20 dark:bg-slate-950/45 dark:text-slate-100"
              >
                Save favorite
              </button>
              <button
                type="button"
                onClick={() => setShowExplanation((prev) => !prev)}
                className="rounded-xl border border-slate-200/70 bg-white/80 px-4 py-2 text-xs font-semibold text-slate-700 transition hover:-translate-y-0.5 dark:border-cyan-400/20 dark:bg-slate-950/45 dark:text-slate-100"
              >
                {showExplanation ? "Hide formula" : "Show formula"}
              </button>
            </div>
            {shareStatus ? <p className="text-xs text-cyan-700 dark:text-cyan-100">{shareStatus}</p> : null}
          </div>

          <div className="relative rounded-3xl border border-white/40 bg-gradient-to-br from-cyan-100/55 via-white/40 to-fuchsia-100/45 p-6 shadow-soft dark:border-cyan-400/20 dark:from-cyan-900/20 dark:via-slate-900/50 dark:to-fuchsia-900/15">
            <MBGParticles burstKey={burstKey} />
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-700 dark:text-cyan-100">Result</p>
            <div className="mt-2">
              <AnimatedNumber
                value={mbgValue}
                duration={0.7}
                formatter={(value) => `${formatDecimal(value)} MBG`}
                className="block text-3xl font-black tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100"
              />
              <AnimatedNumber
                value={rupiahValue}
                formatter={(value) => formatIDR(value)}
                className="mt-1 block text-sm font-semibold text-slate-600 dark:text-cyan-100/85"
              />
            </div>
            <div className="mt-4 space-y-2 text-xs text-slate-600 dark:text-slate-300">
              <p>
                Estimasi: 1 MBG ≈ <strong>{formatIDR(MBG_CONSTANTS.mbgUnitRupiah)}</strong>
              </p>
              <p>
                Baseline biaya: {formatIDR(MBG_CONSTANTS.baselineFoodPerPortion)} bahan +{" "}
                {formatIDR(MBG_CONSTANTS.baselineOpsPerPortion)} operasional
              </p>
              <p>
                Komposisi baseline: {formatPercent(MBG_CONSTANTS.baselineFoodShare)} bahan /{" "}
                {formatPercent(MBG_CONSTANTS.baselineOpsShare)} operasional
              </p>
              <p>Contoh: {meta.example}</p>
              <p>{meta.helperText}</p>
            </div>
            {showExplanation ? (
              <div className="mt-4 rounded-2xl border border-white/45 bg-white/70 p-3 text-xs text-slate-700 dark:border-cyan-400/20 dark:bg-slate-950/45 dark:text-slate-200">
                <p className="font-semibold text-slate-800 dark:text-slate-100">Formula aktif:</p>
                <p className="mt-1">
                  {type === "currency"
                    ? `MBG = Rupiah / ${formatIDR(MBG_CONSTANTS.mbgUnitRupiah)}`
                    : `MBG = (Jumlah x Harga Satuan) / ${formatIDR(MBG_CONSTANTS.mbgUnitRupiah)}`}
                </p>
              </div>
            ) : null}
          </div>
        </div>

        {favorites.length > 0 ? (
          <div className="mt-6 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-cyan-100/80">
              Saved favorites
            </p>
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {favorites.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => applyFavorite(item)}
                  className="rounded-2xl border border-white/45 bg-white/75 p-3 text-left transition hover:-translate-y-0.5 dark:border-cyan-400/20 dark:bg-slate-950/45"
                >
                  <p className="text-xs font-semibold text-slate-700 dark:text-cyan-100">
                    {conversionMeta[item.type].emoji} {conversionMeta[item.type].label}
                  </p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-300">
                    {item.type === "currency" ? formatIDR(parseInteger(item.primary)) : item.primary}
                    {item.secondary ? ` • ${formatIDR(parseInteger(item.secondary))}` : ""}
                  </p>
                  <p className="mt-2 text-sm font-bold text-slate-900 dark:text-slate-100">
                    {formatDecimal(item.mbg)} MBG
                  </p>
                </button>
              ))}
            </div>
          </div>
        ) : null}
      </motion.div>
    </section>
  );
}
