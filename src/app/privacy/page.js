import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import LegalSection from "@/components/ui/LegalSection";

export const metadata = {
  title: "Privacy Policy | StarEleven — AI Automation Agency",
  description:
    "Learn how StarEleven collects, uses, and protects your information across our AI agent, workflow automation, chatbot, and RAG knowledge base services.",
  alternates: {
    canonical: "https://starelevenai.com/privacy",
  },
  openGraph: {
    title: "Privacy Policy | StarEleven — AI Automation Agency",
    description:
      "Privacy practices and data handling details for starelevenai.com and StarEleven AI automation services.",
    url: "https://starelevenai.com/privacy",
    siteName: "StarEleven",
    type: "website",
  },
};

export default function PrivacyPage() {
  return (
    <>
      <Header />

      <main className="bg-[#09090B] text-white pt-16 md:pt-20">
        <section className="relative overflow-hidden py-xl bg-[#09090B] border-b border-zinc-800/80">
          <div className="absolute inset-0 bg-dot-grid opacity-30" />
          <div className="relative z-10 max-w-container mx-auto px-sm md:px-md">
            <span className="block text-[#A3E635] text-xs font-heading font-bold uppercase tracking-widest mb-xs">
              Legal
            </span>
            <h1 className="font-heading font-extrabold uppercase text-4xl md:text-5xl text-white mb-sm">
              Privacy Policy
            </h1>
            <p className="text-zinc-300 max-w-2xl leading-relaxed">
              Last updated: August 2026. This explains what information
              StarEleven collects, how we use it, and the choices you have.
            </p>
          </div>
        </section>

        <section className="bg-[#09090B] py-2xl">
          <div className="max-w-3xl mx-auto px-sm md:px-md">
            <LegalSection title="1. Who We Are">
              <p>
                StarEleven (&ldquo;StarEleven&rdquo;, &ldquo;we&rdquo;,
                &ldquo;us&rdquo;) is an AI automation agency that builds AI
                agents, workflow automation, AI chatbots (WhatsApp, website,
                Instagram), and RAG-based AI knowledge bases for businesses.
                This policy covers information collected through our website
                (starelevenai.com) and in the course of delivering these
                services to our clients.
              </p>
            </LegalSection>

            <LegalSection title="2. Information We Collect">
              <p>We collect information in a few ways:</p>
              <ul className="list-disc pl-md space-y-1">
                <li>
                  <strong className="text-white">
                    Information you give us directly
                  </strong>{" "}
                  — name, email, company name, phone/WhatsApp number, and
                  message content when you fill out our contact form, book a
                  call, or message us on WhatsApp.
                </li>
                <li>
                  <strong className="text-white">
                    Newsletter sign-ups
                  </strong>{" "}
                  — your email address, if you subscribe to updates.
                </li>
                <li>
                  <strong className="text-white">
                    Basic website usage data
                  </strong>{" "}
                  — pages visited, general location (country/city level),
                  device/browser type, collected via analytics tools once
                  installed on the site.
                </li>
                <li>
                  <strong className="text-white">
                    Client project data
                  </strong>{" "}
                  — when we build an AI agent, chatbot, or automation for a
                  client, we may temporarily access business data (e.g. CRM
                  records, documents used for a knowledge base, or chat logs)
                  strictly to build, test, and support that specific system.
                </li>
              </ul>
            </LegalSection>

            <LegalSection title="3. How We Use Your Information">
              <ul className="list-disc pl-md space-y-1">
                <li>To respond to inquiries and provide quotes for our services</li>
                <li>To deliver, test, and support the AI systems we build for clients</li>
                <li>To send updates you&apos;ve opted into (e.g. newsletter)</li>
                <li>To improve our website and services</li>
                <li>To meet legal and accounting obligations</li>
              </ul>
              <p>We do not sell your personal information to third parties.</p>
            </LegalSection>

            <LegalSection title="4. Third-Party Tools We Use">
              <p>
                Depending on the project, we build and operate automations
                using tools such as n8n, Make, AI model APIs, WhatsApp
                Business API, and standard CRM/business software. When your data
                passes through these platforms as part of an automation
                we&apos;ve built for a business you&apos;re interacting with,
                that platform&apos;s own privacy terms also apply. We choose
                reputable providers and only connect the systems needed for a
                given project.
              </p>
            </LegalSection>

            <LegalSection title="5. Data Sharing & Disclosure">
              <p>
                We don&apos;t share your information with third parties
                except: (a) the tools/platforms listed above, strictly to
                deliver the service; (b) service providers who help us run
                our business (e.g. hosting, email); or (c) when required by
                law.
              </p>
            </LegalSection>

            <LegalSection title="6. Data Security">
              <p>
                We take reasonable technical and organizational measures to
                protect the information we handle, including limiting access
                to client data to what&apos;s needed for a project. No method
                of transmission or storage is 100% secure, but we work to
                protect your information appropriately.
              </p>
            </LegalSection>

            <LegalSection title="7. Cookies & Analytics">
              <p>
                Our website may use cookies or similar technologies for basic
                analytics (e.g. understanding which pages are useful) once
                such tools are configured. You can control cookies through
                your browser settings.
              </p>
            </LegalSection>

            <LegalSection title="8. Data Retention">
              <p>
                We keep contact form and inquiry information for as long as
                needed to respond to you and, if you become a client, for the
                duration of our working relationship plus a reasonable period
                for record-keeping. You can request deletion at any time (see
                Section 9).
              </p>
            </LegalSection>

            <LegalSection title="9. Your Rights">
              <p>You can ask us to:</p>
              <ul className="list-disc pl-md space-y-1">
                <li>Tell you what information we hold about you</li>
                <li>Correct inaccurate information</li>
                <li>Delete your information, where we&apos;re not required to keep it</li>
                <li>Unsubscribe from any marketing emails at any time</li>
              </ul>
              <p>
                To do any of this, contact us using the details in Section
                11.
              </p>
            </LegalSection>

            <LegalSection title="10. Children's Privacy">
              <p>
                Our services are intended for businesses, not children. We
                don&apos;t knowingly collect information from anyone under
                18.
              </p>
            </LegalSection>

            <LegalSection title="11. Contact Us">
              <p>
                Questions about this policy? Reach us at{" "}
                <a
                  href="mailto:hello@starelevenai.com"
                  className="text-[#A3E635] underline hover:text-[#84CC16]"
                >
                  hello@starelevenai.com
                </a>{" "}
                or WhatsApp{" "}
                <a
                  href="https://wa.me/923434379809"
                  className="text-[#A3E635] underline hover:text-[#84CC16]"
                >
                  +92 343 4379809
                </a>
                .
              </p>
            </LegalSection>

            <LegalSection title="12. Changes to This Policy">
              <p>
                We may update this policy as our services evolve. Material
                changes will be reflected by updating the &ldquo;Last
                updated&rdquo; date above.
              </p>
            </LegalSection>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}