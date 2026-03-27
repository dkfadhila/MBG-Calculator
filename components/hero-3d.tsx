"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { MBG_CONSTANTS, formatIDR } from "@/lib/mbg";

const floatingItems = [
  { icon: "🪙", label: "Rupiah", value: "IDR Flow" },
  { icon: "🍚", label: "Rice", value: "Harga Pangan" },
  { icon: "🛵", label: "Transport", value: "Biaya Perjalanan" },
  { icon: "📈", label: "Insights", value: "Skala APBN" }
];

export default function Hero3D() {
  const { scrollYProgress } = useScroll();
  const yParallax = useTransform(scrollYProgress, [0, 0.4], [0, -60]);
  const rotateX = useTransform(scrollYProgress, [0, 0.4], [8, -2]);
  const rotateY = useTransform(scrollYProgress, [0, 0.4], [-4, 6]);

  return (
    <section className="relative mx-auto w-full max-w-6xl px-4 pt-6 sm:px-6 sm:pt-10">
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <motion.div style={{ y: yParallax }} className="space-y-6">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex rounded-full border border-cyan-400/30 bg-cyan-300/20 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-700 dark:text-cyan-100"
          >
            Canda, Hanya Perkiraan
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="max-w-xl text-4xl font-black leading-tight text-slate-900 sm:text-5xl dark:text-slate-100"
          >
            Ubah angka besar jadi{" "}
            <span className="bg-gradient-to-r from-cyan-500 via-blue-500 to-fuchsia-500 bg-clip-text text-transparent">
              unit MBG
            </span>{" "}
            yang gampang dibayangin.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1 }}
            className="max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300"
          >
            Dari Rupiah, harga beras, tarif ojek, sampai custom price. Semua langsung diterjemahkan jadi MBG
            (Makan Bergizi Gratis) dengan visual interaktif yang playful dan premium.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.15 }}
            className="flex flex-wrap gap-3"
          >
            <span className="rounded-xl border border-white/40 bg-white/60 px-4 py-2 text-xs font-semibold text-slate-700 shadow-soft backdrop-blur-lg dark:border-cyan-400/20 dark:bg-slate-900/55 dark:text-slate-100">
              1 MBG ≈ {formatIDR(MBG_CONSTANTS.mbgUnitRupiah)}
            </span>
            <span className="rounded-xl border border-white/40 bg-white/60 px-4 py-2 text-xs font-semibold text-slate-700 shadow-soft backdrop-blur-lg dark:border-cyan-400/20 dark:bg-slate-900/55 dark:text-slate-100">
              Baseline: {formatIDR(MBG_CONSTANTS.baselineFoodPerPortion)} + {formatIDR(MBG_CONSTANTS.baselineOpsPerPortion)}
            </span>
            <span className="rounded-xl border border-white/40 bg-white/60 px-4 py-2 text-xs font-semibold text-slate-700 shadow-soft backdrop-blur-lg dark:border-cyan-400/20 dark:bg-slate-900/55 dark:text-slate-100">
              Target: {new Intl.NumberFormat("id-ID").format(MBG_CONSTANTS.recipients)} penerima
            </span>
          </motion.div>
        </motion.div>

        <motion.div
          style={{ rotateX, rotateY }}
          className="relative mx-auto h-[360px] w-full max-w-md [perspective:1200px]"
        >
          <div className="absolute inset-0 rounded-[2rem] border border-white/35 bg-gradient-to-br from-white/65 via-cyan-100/35 to-fuchsia-100/30 shadow-soft backdrop-blur-xl dark:border-cyan-400/20 dark:from-slate-900/80 dark:via-slate-900/60 dark:to-blue-900/40" />
          {floatingItems.map((item, index) => {
            const row = Math.floor(index / 2);
            const col = index % 2;
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, scale: 0.85, y: 20 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  y: [0, -10, 0],
                  rotateY: [0, 8, 0],
                  rotateX: [0, -6, 0]
                }}
                transition={{
                  duration: 5 + index,
                  delay: 0.18 * index,
                  repeat: Number.POSITIVE_INFINITY,
                  repeatType: "mirror",
                  ease: "easeInOut"
                }}
                className="absolute flex h-36 w-[47%] origin-center flex-col justify-between rounded-2xl border border-white/45 bg-white/55 p-4 shadow-soft backdrop-blur-xl dark:border-cyan-400/20 dark:bg-slate-900/65"
                style={{
                  top: row === 0 ? 18 : 192,
                  left: col === 0 ? "3%" : "50%",
                  transformStyle: "preserve-3d"
                }}
              >
                <span className="text-3xl">{item.icon}</span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-cyan-100/70">
                    {item.label}
                  </p>
                  <p className="text-sm font-bold text-slate-800 dark:text-slate-100">{item.value}</p>
                </div>
              </motion.div>
            );
          })}
          <motion.div
            animate={{ scale: [1, 1.08, 1], opacity: [0.35, 0.52, 0.35] }}
            transition={{ duration: 4.2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
            className="absolute -bottom-4 left-1/2 h-16 w-64 -translate-x-1/2 rounded-full bg-gradient-to-r from-cyan-400/45 via-blue-500/30 to-fuchsia-500/45 blur-2xl"
          />
        </motion.div>
      </div>
    </section>
  );
}
