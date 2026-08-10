import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import LegalSection from "@/components/ui/LegalSection";

export const metadata = {
  title: "Terms of Service | StarEleven — AI Automation Agency",
  description:
    "Read the terms governing StarEleven's AI agent, workflow automation, AI chatbot, and RAG knowledge base services for businesses.",
};

export default function TermsPage() {
  return (
    <>
      <Header />

      <main className="pt-16 md:pt-20">
        <section className="relative overflow-hidden py-xl bg-bg-primary">
          <div className="absolute inset-0 bg-dot-grid opacity-30" />
          <div className="relative z-10 max-w-container mx-auto px-sm md:px-md">
            <span className="block text-lime text-xs font-heading font-bold uppercase tracking-widest mb-xs">
              Legal
            </span>
            <h1 className="font-heading font-extrabold uppercase text-4xl md:text-5xl text-text-primary mb-sm">
              Terms of Service
            </h1>
            <p className="text-text-secondary max-w-2xl">
              Last updated: August 2026. Please read these terms before using
              our website or engaging StarEleven for a project.
            </p>
          </div>
        </section>

        <section className="bg-bg-primary py-2xl">
          <div className="max-w-3xl mx-auto px-sm md:px-md">
            <LegalSection title="1. Agreement to Terms">
              <p>
                By using starelevenai.com or engaging StarEleven for AI
                agents, workflow automation, AI chatbots, or RAG-based AI
                knowledge base services, you agree to these terms. If you
                don&apos;t agree, please don&apos;t use our website or
                services.
              </p>
            </LegalSection>

            <LegalSection title="2. Our Services">
              <p>
                StarEleven designs, builds, and supports custom AI
                automation — including AI agents, workflow automation (via
                tools like n8n and Make), AI chatbots for WhatsApp/website/
                Instagram, and RAG-based AI knowledge bases. Every engagement
                is scoped individually; exact deliverables, timeline, and
                pricing are agreed with each client before work begins,
                typically following a free discovery call.
              </p>
            </LegalSection>

            <LegalSection title="3. Quotes & Project Scope">
              <p>
                Pricing and timelines discussed on a discovery call or in a
                proposal are estimates based on the scope described at that
                time. Significant changes to scope during a project may
                require a revised quote or timeline, which we&apos;ll always
                discuss with you first.
              </p>
            </LegalSection>

            <LegalSection title="4. Client Responsibilities">
              <p>To deliver a project, we typically need you to:</p>
              <ul className="list-disc pl-md space-y-1">
                <li>Provide accurate information about your business and workflows</li>
                <li>Give timely access to any systems, accounts, or documents needed for the integration (e.g. WhatsApp Business, CRM, internal docs for a knowledge base)</li>
                <li>Review and respond to check-ins in reasonable time, so the project stays on schedule</li>
              </ul>
            </LegalSection>

            <LegalSection title="5. Third-Party Platforms">
              <p>
                Our automations often run on or connect to third-party
                platforms (WhatsApp Business API, OpenAI-based models, n8n,
                Make, your CRM, etc.). You&apos;re responsible for maintaining
                your own accounts on these platforms and complying with their
                terms. StarEleven isn&apos;t responsible for outages, pricing
                changes, or policy changes made by third-party providers,
                though we&apos;ll help you adapt where we can.
              </p>
            </LegalSection>

            <LegalSection title="6. Payment">
              <p>
                Payment terms (deposits, milestones, and due dates) are set
                out in each client&apos;s individual quote or agreement. Work
                on a project begins once the agreed payment terms are
                confirmed.
              </p>
            </LegalSection>

            <LegalSection title="7. Intellectual Property">
              <p>
                Once a project is paid in full, the client owns the specific
                automation, chatbot flow, or system we built for them.
                StarEleven retains ownership of our own general tools,
                internal frameworks, and know-how used to build it — these
                aren&apos;t transferred just because they were used on your
                project.
              </p>
            </LegalSection>

            <LegalSection title="8. Support After Launch">
              <p>
                Ongoing monitoring and optimization is part of how we work —
                this is the &ldquo;Launch &amp; Support&rdquo; step in our
                process. The specific support period and scope included with
                a project (and what&apos;s available afterward) is confirmed
                with each client individually.
              </p>
            </LegalSection>

            <LegalSection title="9. Limitation of Liability">
              <p>
                We build automation carefully and test before launch, but AI
                systems and third-party platforms aren&apos;t infallible. To
                the extent permitted by law, StarEleven isn&apos;t liable for
                indirect or consequential losses arising from the use of the
                systems we build, including issues caused by third-party
                platform changes, outages, or misuse.
              </p>
            </LegalSection>

            <LegalSection title="10. Termination">
              <p>
                Either party can end an engagement as set out in the
                project&apos;s agreement. Work completed and validly invoiced
                up to that point remains payable.
              </p>
            </LegalSection>

            <LegalSection title="11. Governing Law">
              <p>
                These terms are governed by the laws of Pakistan, without
                regard to conflict-of-law rules.
              </p>
            </LegalSection>

            <LegalSection title="12. Changes to These Terms">
              <p>
                We may update these terms as our services evolve. Material
                changes will be reflected by updating the &ldquo;Last
                updated&rdquo; date above.
              </p>
            </LegalSection>

            <LegalSection title="13. Contact Us">
              <p>
                Questions about these terms? Reach us at{" "}
                <a href="mailto:hello@starelevenai.com" className="text-lime underline hover:text-lime-hover">
                  hello@starelevenai.com
                </a>{" "}
                or WhatsApp{" "}
                <a href="https://wa.me/923434379809" className="text-lime underline hover:text-lime-hover">
                  +92 343 4379809
                </a>
                .
              </p>
            </LegalSection>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
