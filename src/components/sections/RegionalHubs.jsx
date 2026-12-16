import Link from "next/link";

export default function RegionalHubs() {
  return (
    <section className="border-b border-zinc-800/80 px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-2xl font-bold text-white sm:text-3xl">
          Regional AI Automation Hubs: USA &amp; Pakistan
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-zinc-800 bg-[#121215] p-6">
            <h3 className="text-lg font-bold text-white">AI Automation Agency — USA</h3>
            <p className="mt-2 text-sm text-zinc-300">
              Workflow automation, CRM lead qualification, and private RAG assistants for
              US businesses and agencies.
            </p>
            <Link
              href="/ai-automation-agency-usa"
              className="mt-4 inline-block text-sm font-semibold text-[#A3E635] hover:underline"
            >
              Open USA Page →
            </Link>
          </div>
          <div className="rounded-2xl border border-zinc-800 bg-[#121215] p-6">
            <h3 className="text-lg font-bold text-white">AI Automation Agency — Pakistan</h3>
            <p className="mt-2 text-sm text-zinc-300">
              WhatsApp automation, lead capture, and operational workflows for businesses in
              Pakistan.
            </p>
            <Link
              href="/ai-automation-agency-pakistan"
              className="mt-4 inline-block text-sm font-semibold text-[#A3E635] hover:underline"
            >
              Open Pakistan Page →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}