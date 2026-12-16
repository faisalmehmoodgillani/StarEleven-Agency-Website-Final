import Link from "next/link";

export default function ProductSpotlight() {
  return (
    <section className="border-b border-zinc-800/80 bg-[#0C0C0F] px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl rounded-2xl border border-[#84CC16]/35 bg-[#121215] p-8">
        <span className="font-mono text-xs font-semibold uppercase text-[#A3E635]">
          Flagship SaaS Platform
        </span>
        <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
          StarEleven AI Workforce OS
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-300">
          Run separate AI workspaces for teams or client accounts with isolated data,
          multi-model switching, and BYOK ($0/month) or managed plans.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/product"
            className="rounded-xl bg-[#84CC16] px-5 py-2.5 text-sm font-bold text-zinc-950 hover:bg-[#A3E635]"
          >
            View SaaS Plans &amp; Features
          </Link>
          <Link
            href="/services"
            className="rounded-xl border border-zinc-700 px-5 py-2.5 text-sm font-semibold text-white hover:border-[#84CC16]"
          >
            Custom Agency Services
          </Link>
        </div>
      </div>
    </section>
  );
}