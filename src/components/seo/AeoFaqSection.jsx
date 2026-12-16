export default function AeoFaqSection({
  badge = "AEO & GEO KNOWLEDGE BASE",
  title = "Frequently Asked Questions",
  subtitle = "Direct, transparent answers for business leaders and technical teams.",
  faqs = [],
  injectSchema = true,
}) {
  if (!faqs || faqs.length === 0) return null;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <section
      aria-labelledby="aeo-faq-heading"
      className="border-t border-zinc-800/80 bg-[#09090B] py-20 px-4 sm:px-6 lg:px-8"
    >
      {injectSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <span className="inline-block rounded-full border border-[#84CC16]/30 bg-[#84CC16]/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-[#A3E635]">
            {badge}
          </span>
          <h2
            id="aeo-faq-heading"
            className="mt-4 font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl"
          >
            {title}
          </h2>
          <p className="mt-3 text-sm text-zinc-400 sm:text-base">{subtitle}</p>
        </div>

        <div className="mt-10 space-y-4">
          {faqs.map((faq, idx) => (
            <details
              key={idx}
              open={idx === 0}
              className="group rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 transition hover:border-[#84CC16]/40"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-base font-semibold text-white sm:text-lg">
                <span>{faq.question}</span>
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-zinc-700 text-[#84CC16] transition group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-4 border-t border-zinc-800/80 pt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}