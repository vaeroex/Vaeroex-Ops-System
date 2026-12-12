import Link from "next/link";
import { Database, FileLock2, ShieldCheck, UserRoundCheck } from "lucide-react";
import { PublicFooter } from "@/components/legal/PublicFooter";
import { PublicSiteHeader } from "@/components/legal/PublicSiteHeader";
import { PublicCtaBand, PublicPageHero } from "@/components/marketing/PublicPagePrimitives";
import { VAEROEX_CONTACT_EMAILS, VAEROEX_MAILTO_LINKS } from "@/lib/contact/emails";
import { trustSections } from "@/lib/legal/content";
import { nistProfile } from "@/lib/marketing/discovery-evidence";

function trustSection(title: (typeof trustSections)[number][0]) {
  if (title === "Deterministic Business Intelligence") return [title, "VSI uses calculation checks and supporting information to help reduce unsupported figures. Relevant, up-to-date records matter; missing information and important outputs require review."] as const;
  return trustSections.find(([sectionTitle]) => sectionTitle === title) ?? trustSections[0];
}

const trustGroups = [
  {
    title: "Workspace and data protection",
    summary: "Who can access your workspace and how your information is protected.",
    icon: FileLock2,
    items: [
      trustSection("Workspace Isolation"),
      trustSection("Infrastructure & Security"),
      trustSection("Secure Data Handling"),
      trustSection("Current Information Controls")
    ]
  },
  {
    title: "Evidence and intelligence quality",
    summary: "How VSI checks business answers against evidence and explains what is missing.",
    icon: Database,
    items: [
      trustSection("Evidence-Backed Intelligence"),
      trustSection("Deterministic Business Intelligence"),
      trustSection("Explainable Executive Reasoning")
    ]
  },
  {
    title: "Explainability, review, and accountability",
    summary: "How to check an answer and stay in control of business decisions.",
    icon: ShieldCheck,
    items: [
      trustSection("Source Content Safeguards"),
      trustSection("Leadership Control"),
      trustSection("Accountability Records")
    ]
  },
  {
    title: "Current boundaries and customer responsibility",
    summary: "What to review, what not to upload, and where to get help.",
    icon: UserRoundCheck,
    items: [
      trustSection("Reviewing Important Answers"),
      trustSection("Sensitive Data Boundaries"),
      trustSection("Customer Responsibility"),
      trustSection("Security Contact")
    ]
  }
] as const;

function TrustNotes({ inApp = false }: { inApp?: boolean }) {
  return (
    <section className={`rounded-lg border p-5 ${inApp ? "border-line bg-white" : "border-amber-300/20 bg-amber-950/10"}`}>
      <h2 className={`text-base font-semibold ${inApp ? "text-ink" : "text-white"}`}>Important trust notes</h2>
      <ul className={`mt-3 grid gap-2 text-sm leading-6 ${inApp ? "text-muted" : "text-slate-400"}`}>
        <li>Only supported file types can be uploaded. Vaeroex does not currently claim malware scanning or automatic detection of sensitive data in uploads. Check files before sharing them.</li>
        <li>No online service can guarantee absolute security. Customers remain responsible for account access, workspace roles, and the data they enter.</li>
        <li>Vaeroex outputs may be incomplete or inaccurate and require human review before making important decisions.</li>
        <li>Do not enter patient data, PHI/ePHI, medical record numbers, insurance IDs, Social Security numbers, or other prohibited sensitive data in files, notes, chats, or support requests.</li>
      </ul>
      {inApp ? (
        <Link href="/app/support" className="mt-5 inline-flex min-h-11 items-center rounded-lg bg-vaeroex-blue px-4 py-2 text-sm font-semibold text-white">Contact Support</Link>
      ) : (
        <p className="mt-4 text-sm text-slate-300">Security, privacy, or trust questions: <a href={VAEROEX_MAILTO_LINKS.support} className="font-semibold text-cyan-200 hover:text-white">{VAEROEX_CONTACT_EMAILS.support}</a></p>
      )}
    </section>
  );
}

function TrustContent({ inApp }: { inApp: boolean }) {
  return (
    <div className="space-y-4">
      {inApp ? (
        <header className="border-b border-line/80 pb-5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-vaeroex-blue">Trust Center</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-normal text-ink">Your information. Your evidence. Your decisions.</h1>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-muted">Learn how workspace access works, how answers use evidence, and what you should review.</p>
        </header>
      ) : null}

      <p className={`text-sm leading-7 ${inApp ? "text-muted" : "text-slate-300"}`}>Published workspace controls describe the current hosted product where applicable. Commissioned implementations have controls and responsibilities defined for their own scope. VSI capabilities and safeguards depend on the implementation; important AI outputs require human review.</p>
      <div className="grid gap-3 lg:grid-cols-2">
        {trustGroups.map((group, index) => {
          const Icon = group.icon;
          return (
            <details key={group.title} open={index === 0} className={`group rounded-lg border p-4 ${inApp ? "border-line bg-white" : "border-white/10 bg-white/[0.035]"}`}>
              <summary className="flex min-h-11 cursor-pointer list-none items-start gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/60">
                <span className={`mt-0.5 rounded-md border p-2 ${inApp ? "border-vaeroex-blue/20 bg-vaeroex-soft text-vaeroex-blue" : "border-cyan-300/20 bg-cyan-950/25 text-cyan-100"}`}>
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className={`block font-semibold ${inApp ? "text-ink" : "text-white"}`}>{group.title}</span>
                  <span className={`mt-1 block text-sm leading-5 ${inApp ? "text-muted" : "text-slate-400"}`}>{group.summary}</span>
                </span>
                <span className={`shrink-0 text-xs font-semibold ${inApp ? "text-vaeroex-blue" : "text-cyan-200"}`}>
                  <span className="group-open:hidden">Open</span>
                  <span className="hidden group-open:inline">Close</span>
                </span>
              </summary>
              <div className={`mt-4 divide-y border-t pt-1 ${inApp ? "divide-line border-line" : "divide-white/10 border-white/10"}`}>
                {group.items.map(([title, body]) => (
                  <div key={title} className="py-4">
                    <h2 className={`text-sm font-semibold ${inApp ? "text-ink" : "text-slate-100"}`}>{title}</h2>
                    <p className={`mt-1 text-sm leading-6 ${inApp ? "text-muted" : "text-slate-400"}`}>{body}</p>
                  </div>
                ))}
              </div>
            </details>
          );
        })}
      </div>

      <TrustNotes inApp />
    </div>
  );
}

export function TrustCenterPage({ inApp = false }: { inApp?: boolean }) {
  if (inApp) {
    return <TrustContent inApp />;
  }

  return (
    <main className="vaeroex-public-site min-h-screen bg-[#030712] text-white">
      <PublicSiteHeader />
      <PublicPageHero
        eyebrow="Trust at Vaeroex"
        title="How to check the evidence behind an answer"
        description="Inspect the sources, separate observations from predictions, and check what the evidence leaves unresolved."
      />
      <section className="border-b border-white/10 bg-[#050b18] px-5 py-12 sm:px-6 sm:py-14">
        <div className="mx-auto max-w-7xl">
          <section className="space-y-4 text-slate-300" aria-labelledby="research-evidence">
            <h2 className="text-2xl font-semibold text-white" id="research-evidence">Drug Discovery Intelligence</h2>
            <p className="max-w-3xl leading-7">The public demo uses fixed, published experimental structures. Private research projects use organization membership to control access to runs, structures, files, and decisions. Reviewers can compare a published measurement, a model prediction, and the reason a colleague recorded for advancing a compound.</p>
            <h2 className="pt-4 text-2xl font-semibold text-white">Confidential research and VSI</h2>
            <p className="max-w-3xl leading-7">Private VDDI projects support confidential research you are authorized to store. Workspace and project permissions control access. When you submit a VSI question, OpenAI receives the question text and relevant approved public evidence. The current subscription terms limit VSI questions to public information. API data sharing for training is disabled. OpenAI may retain submitted content in standard abuse-monitoring logs for up to 30 days, subject to legal and safety exceptions.</p>
            <p className="max-w-3xl leading-7">See the <Link href="/privacy">Privacy Policy</Link> and <Link href="/data-retention">Data Retention Notice</Link> for processing and deletion details.</p>
            <h2 className="pt-4 text-2xl font-semibold text-white">Checking a VSI answer</h2>
            <p className="max-w-3xl leading-7">Vaeroex Super Intelligence (VSI) checks cited references against the sources available for an answer. Open a citation to see whether the source supports the claim. NIST’s generative AI risk profile explains how an AI system can express an incorrect answer with confidence.</p>
            <a href={nistProfile} className="vx-text-link">Read the NIST Generative AI Profile (PDF)</a>
          </section>
          <div className="mt-8"><TrustNotes /></div>
        </div>
      </section>
      <PublicCtaBand
        eyebrow="Questions about trust or security?"
        title="Get a direct answer from Vaeroex."
        description="Contact the Vaeroex support team for current platform, privacy, security, or responsible-use questions."
        primaryHref="/support"
        primaryLabel="Contact support"
        secondaryHref="/privacy"
        secondaryLabel="Read the Privacy Policy"
      />
      <PublicFooter />
    </main>
  );
}
