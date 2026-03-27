import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { PageBackground } from "@/components/page-background";

const references = [
  {
    title: "BGN: Anggaran bahan makan Rp8.000-Rp10.000",
    source: "Badan Gizi Nasional",
    url: "https://www.bgn.go.id/news/siaran-pers/bgn-ingatkan-anggaran-bahan-makan-mbg-rp8000-rp10000-bukan-rp15000",
    note: "Menjelaskan bahwa biaya bahan makanan berbeda dari total biaya porsi."
  },
  {
    title: "BGN: Klarifikasi rincian porsi MBG",
    source: "Badan Gizi Nasional",
    url: "https://www.bgn.go.id/news/siaran-pers/klarifikasi-bgn-terkait-viral-menu-mbg-berupa-bahan-mentah-di-tangerang-selatan",
    note: "Menjelaskan komponen bahan makanan, operasional, dan fasilitas pendukung."
  },
  {
    title: "Asumsi baseline aplikasi",
    source: "Model MBG Converter",
    url: "",
    note: "Baseline saat ini: budget harian Rp1,2T, target 82,9 juta penerima, unit MBG dihitung dari budget/target."
  }
];

export default function ReferencesPage() {
  return (
    <main className="relative min-h-screen overflow-hidden pb-4">
      <PageBackground />
      <Navbar />

      <section className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
        <div className="rounded-3xl border border-white/40 bg-white/65 p-6 shadow-soft backdrop-blur-xl dark:border-cyan-400/20 dark:bg-slate-900/65 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-700 dark:text-cyan-100">References</p>
          <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-900 dark:text-slate-100">
            Referensi MBG di Aplikasi
          </h1>
          <p className="mt-2 max-w-3xl text-sm text-slate-600 dark:text-slate-300">
            Halaman ini merangkum sumber rujukan dan asumsi model yang dipakai untuk kalkulasi MBG agar transparan
            dan mudah direvisi.
          </p>

          <div className="mt-6 grid gap-3">
            {references.map((ref) => (
              <article
                key={ref.title}
                className="rounded-2xl border border-white/45 bg-white/75 p-4 shadow-soft dark:border-cyan-400/20 dark:bg-slate-950/45"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-cyan-100/80">
                  {ref.source}
                </p>
                <h2 className="mt-1 text-lg font-bold text-slate-900 dark:text-slate-100">{ref.title}</h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{ref.note}</p>
                {ref.url ? (
                  <a
                    href={ref.url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex rounded-full border border-slate-200/70 bg-white/80 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:-translate-y-0.5 dark:border-cyan-400/20 dark:bg-slate-900/60 dark:text-cyan-100"
                  >
                    Buka referensi
                  </a>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
