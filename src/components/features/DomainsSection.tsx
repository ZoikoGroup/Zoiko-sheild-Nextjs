import React from "react";
import { AlertTriangle, Circle, FileText, ListChecks, ShieldCheck, Sun, Rows3, Dot, type LucideIcon } from "lucide-react";
import { ArrowLink, Container, SectionHeading, StatePill } from "./shared";

const DOMAIN_CARDS: {
  icon: LucideIcon;
  title: string;
  body: string;
  chips: string[];
  boundary: string;
  posture: { icon: LucideIcon; label: string };
  cta: { label: string; href: string };
}[] = [
  {
    icon: FileText,
    title: "Evidence Ledger & Verification",
    body: "Evidence identity, lineage, completeness, integrity and verification context — with full history.",
    chips: ["Evidence identity", "Source authority", "Lineage", "Completeness", "Verification"],
    boundary: "Verification is not certification, causality, a risk decision or a compliance verdict.",
    posture: { icon: Circle, label: "Mostly read-only" },
    cta: { label: "Explore Evidence", href: "/evidence-ledger-verification" },
  },
  {
    icon: ListChecks,
    title: "Compliance Control Plane",
    body: "Controls, mappings, tests, assessments, exceptions, linked evidence and an audit workspace.",
    chips: ["Controls", "Mappings", "Tests", "Assessments", "Exceptions", "Audit workspace"],
    boundary: "Framework mapping is not certification; displayed state stays attributable.",
    posture: { icon: Rows3, label: "Governed records" },
    cta: { label: "Explore Compliance", href: "/compliance-control-plane" },
  },
  {
    icon: ShieldCheck,
    title: "Detection & Response",
    body: "Signal, correlation, investigation, evidence, decision history and governed response context.",
    chips: ["Signal intake", "Correlation", "Investigation", "Decision record", "Governed response"],
    boundary: "Correlation is not causality; no autonomous-response claim.",
    posture: { icon: Dot, label: "Decision-right governed" },
    cta: { label: "Explore D&R", href: "/detection-and-response" },
  },
  {
    icon: Sun,
    title: "AI Security & Governance",
    body: "Purpose, grounding, tools, decision rights, override/fallback, data use and AI-risk controls.",
    chips: ["Purpose & grounding", "Tool permissions", "Decision rights", "Override & fallback", "AI-risk controls"],
    boundary: "AI assistance does not replace accountable human authority.",
    posture: { icon: Rows3, label: "Advisory by default" },
    cta: { label: "Explore AI", href: "/ai-security-governance" },
  },
];

export function DomainsSection() {
  return (
    <section aria-labelledby="features-domains-title" className="bg-[#F5F1EA] py-16 sm:py-20">
      <Container>
        <SectionHeading
          id="features-domains-title"
          eyebrow="Platform domains"
          title="Four current core destinations"
          intro="These four domains are current public platform destinations. Their child capabilities keep their own readiness states — a parent being current does not make every child shipped."
        />
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          {DOMAIN_CARDS.map(({ icon: Icon, title, body, chips, boundary, posture, cta }) => {
            const PostureIcon = posture.icon;
            return (
              <article key={title} className="flex flex-col rounded-xl border border-[#E3DCC9] bg-white p-6">
                <div className="flex items-start gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#143A4A] text-white">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-xl font-extrabold tracking-[-0.01em] text-[#1B1B19]">{title}</h3>
                    <StatePill state="Current" className="mt-1" />
                  </div>
                </div>
                <p className="mt-4 text-[15px] leading-relaxed text-[#3A3935]">{body}</p>
                <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${title} capabilities`}>
                  {chips.map((c) => (
                    <li
                      key={c}
                      className="rounded-full border border-[#DCD6CA] bg-[#F8F6F1] px-3 py-1 text-xs font-medium text-[#1B1B19]"
                    >
                      {c}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 flex items-start gap-2.5 rounded-lg bg-[#F5EBD0] px-4 py-3 text-[13px] text-[#9A6B12]">
                  <AlertTriangle aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  {boundary}
                </p>
                <div className="mt-auto flex items-center justify-between gap-3 pt-5">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8E9E6] px-3 py-1 text-xs font-semibold text-[#1B1B19]">
                    <PostureIcon aria-hidden="true" className="h-3 w-3" />
                    {posture.label}
                  </span>
                  <ArrowLink href={cta.href}>{cta.label}</ArrowLink>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
