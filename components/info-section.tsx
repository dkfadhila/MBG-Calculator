import { MBG_CONSTANTS, formatDecimal, formatIDR, formatPercent } from "@/lib/mbg";

export function InfoSection() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="grid gap-4 lg:grid-cols-2">
        <article className="rounded-3xl border border-white/45 bg-white/65 p-6 shadow-soft backdrop-blur-xl dark:border-cyan-400/20 dark:bg-slate-900/60">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-700 dark:text-cyan-100">
            What is MBG Converter?
          </p>
          <h3 className="mt-2 text-2xl font-black tracking-tight text-slate-900 dark:text-slate-100">
            Unit ekonomi yang lebih relate
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            MBG Converter membantu menerjemahkan angka anggaran pemerintah jadi unit yang lebih mudah dipahami:
            porsi makan bergizi. Dengan begitu, skala triliunan rupiah terasa lebih nyata dalam konteks keseharian.
          </p>
          <div className="mt-4 rounded-2xl border border-white/45 bg-white/70 p-4 text-xs text-slate-600 dark:border-cyan-400/20 dark:bg-slate-950/45 dark:text-slate-300">
            <p>
              Patokan harian: {formatIDR(MBG_CONSTANTS.dailyBudget)} untuk{" "}
              {new Intl.NumberFormat("id-ID").format(MBG_CONSTANTS.recipients)} penerima.
            </p>
            <p className="mt-1">
              1 MBG baseline = {formatIDR(MBG_CONSTANTS.mbgUnitRupiah)} = {formatIDR(MBG_CONSTANTS.baselineFoodPerPortion)}{" "}
              bahan + {formatIDR(MBG_CONSTANTS.baselineOpsPerPortion)} operasional.
            </p>
            <p className="mt-1">
              Komposisi baseline: {formatPercent(MBG_CONSTANTS.baselineFoodShare)} bahan dan{" "}
              {formatPercent(MBG_CONSTANTS.baselineOpsShare)} operasional.
            </p>
          </div>
        </article>

        <article className="rounded-3xl border border-white/45 bg-white/65 p-6 shadow-soft backdrop-blur-xl dark:border-cyan-400/20 dark:bg-slate-900/60">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-700 dark:text-cyan-100">How to Use</p>
          <h3 className="mt-2 text-2xl font-black tracking-tight text-slate-900 dark:text-slate-100">Sistematika hitung</h3>
          <div className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
            <p>1. Tentukan nilai Rupiah (langsung atau hasil jumlah × harga satuan).</p>
            <p>
              2. Konversi MBG: <code>MBG = Rupiah / {formatDecimal(MBG_CONSTANTS.mbgUnitRupiah)}</code>
            </p>
            <p>
              3. Range kebijakan tetap ditampilkan: total porsi {formatIDR(MBG_CONSTANTS.totalPerPortionMin)}-
              {formatIDR(MBG_CONSTANTS.totalPerPortionMax)}, bahan {formatIDR(MBG_CONSTANTS.foodPerPortionMin)}-
              {formatIDR(MBG_CONSTANTS.foodPerPortionMax)}, operasional {formatIDR(MBG_CONSTANTS.opsPerPortionMin)}-
              {formatIDR(MBG_CONSTANTS.opsPerPortionMax)}.
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
