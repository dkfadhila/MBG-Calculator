"use client";

import dynamic from "next/dynamic";

const Hero3D = dynamic(() => import("@/components/hero-3d"), {
  ssr: false,
  loading: () => (
    <section className="mx-auto w-full max-w-6xl px-4 pt-8 sm:px-6">
      <div className="h-[360px] animate-pulse rounded-3xl bg-white/50 dark:bg-slate-900/40" />
    </section>
  )
});

export function HeroLazy() {
  return <Hero3D />;
}
