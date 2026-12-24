"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search, X } from "lucide-react";

const PAGES: { label: string; href: string; keywords?: string }[] = [
  { label: "Platform Overview", href: "/platform-overview", keywords: "architecture layers" },
  { label: "Compliance Control Plane", href: "/compliance-control-plane", keywords: "audit controls" },
  { label: "Evidence & Verification", href: "/evidence-ledger-verification", keywords: "ledger integrity" },
  { label: "AI Security & Governance", href: "/ai-security-governance" },
  { label: "Detection & Response", href: "/detection-and-response", keywords: "threat cases" },
  { label: "Integrations", href: "/integrations", keywords: "connectors" },
  { label: "Managed Defense", href: "/managed-defense", keywords: "mdr soc services" },
  { label: "Continuous Assurance", href: "/continuous-assurance", keywords: "monitoring services" },
  { label: "vCISO & Advisory", href: "/vciso-advisory", keywords: "services" },
  { label: "Compare starting paths", href: "/compare-starting-paths" },
  { label: "Prove controls continuously", href: "/prove-controls-continuously", keywords: "audit solutions" },
  { label: "Consolidate security operations", href: "/consolidate-security-operations", keywords: "solutions" },
  { label: "Report risk to leadership", href: "/report-risk-to-the-board", keywords: "board solutions" },
  { label: "Financial Services & Fintech", href: "/financial-service-fintech", keywords: "bank" },
  { label: "Payments & Insurance", href: "/payments-insurance", keywords: "pci" },
  { label: "SaaS, Cloud & AI Providers", href: "/b2b-saas", keywords: "b2b" },
  { label: "Pricing Overview", href: "/pricing", keywords: "plans cost" },
  { label: "Compare Plans", href: "/compare-plans", keywords: "pricing" },
  { label: "Features", href: "/features" },
  { label: "Pricing Add-ons", href: "/add-ons" },
  { label: "ROI Calculator", href: "/roi-calculator" },
  { label: "Estimate Your Cost", href: "/cost-estimator", keywords: "pricing" },
  { label: "Total Cost of Ownership", href: "/total-cost-of-ownership", keywords: "tco" },
  { label: "Pricing FAQ", href: "/pricing-faq" },
  { label: "Managed Service Providers", href: "/managed-service-providers", keywords: "msp" },
  { label: "Government & Regulated", href: "/government-regulated" },
  { label: "Documentation", href: "/developers-documentation", keywords: "docs api developers" },
  { label: "Evidence Verifier", href: "/verify-evidence" },
  { label: "Guides & Frameworks", href: "/guides-framework", keywords: "soc 2 iso 27001 hipaa" },
  { label: "Security & Compliance Glossary", href: "/security-compliance-glossary" },
  { label: "Research & Engineering", href: "/research-engineering-blog", keywords: "blog" },
  { label: "About Zoiko Tech", href: "/about-zoiko-tech", keywords: "company" },
  { label: "Trust Center", href: "/trust-center", keywords: "security privacy" },
  { label: "System Status", href: "/system-status", keywords: "uptime" },
  { label: "Support", href: "/support-center", keywords: "help" },
  { label: "Leadership", href: "/leadership", keywords: "company team" },
  { label: "Partners", href: "/partners" },
  { label: "Contact", href: "/contact", keywords: "sales" },
  { label: "Book a Demo", href: "/book-a-demo" },
];

export function SiteSearch() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (open) dialogRef.current?.showModal();
  }, [open]);

  const close = () => {
    dialogRef.current?.close();
    setOpen(false);
    setQuery("");
  };

  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  const results = PAGES.filter(({ label, keywords = "" }) => {
    const text = `${label} ${keywords}`.toLowerCase();
    return terms.every((term) => text.includes(term));
  }).slice(0, 8);

  return (
    <>
      <button
        type="button"
        aria-label="Search pages"
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
        className="p-1.5 text-[#020818] hover:text-[#A52227] transition-colors"
      >
        <Search aria-hidden="true" className="w-5 h-5" />
      </button>

      {open && (
        <dialog
          ref={dialogRef}
          aria-label="Search pages"
          onClose={close}
          onClick={(e) => e.target === e.currentTarget && close()}
          className="mx-auto mt-28 w-[calc(100%-2rem)] max-w-xl rounded-2xl bg-white p-0 text-[#020818] shadow-2xl backdrop:bg-[#00243A]/60"
        >
          <div className="p-4">
            <div className="flex items-center gap-3 border-b border-gray-200 pb-3">
              <Search aria-hidden="true" className="w-5 h-5 shrink-0 text-gray-500" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search pages"
                placeholder="Search pages"
                className="w-full bg-transparent text-base outline-none placeholder:text-gray-500"
              />
              <button type="button" aria-label="Close search" onClick={close} className="p-1 hover:text-[#A52227]">
                <X aria-hidden="true" className="w-5 h-5" />
              </button>
            </div>
            <ul className="pt-2">
              {results.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={close}
                    className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-[#F6F4EE] hover:text-[#A52227]"
                  >
                    {label}
                    <ArrowRight aria-hidden="true" className="w-4 h-4" />
                  </Link>
                </li>
              ))}
            </ul>
            {results.length === 0 && (
              <p role="status" className="px-3 py-4 text-sm text-gray-600">
                No pages match “{query}”.
              </p>
            )}
          </div>
        </dialog>
      )}
    </>
  );
}
