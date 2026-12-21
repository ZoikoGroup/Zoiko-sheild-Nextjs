import React from "react";
import Link from "next/link";
import { Linkedin, Youtube, Facebook, Instagram, ArrowRight, ChevronDown } from "lucide-react";
import { ZoikoLogo } from "@/components/common/ZoikoLogo";

const XIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const PinterestIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
    <path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z" />
  </svg>
);

const socialLinks = [
  { href: "https://www.linkedin.com/company/zoiko-shield/", label: "LinkedIn", icon: <Linkedin className="w-4 h-4" /> },
  { href: "https://www.youtube.com/@ZoikoShield", label: "YouTube", icon: <Youtube className="w-4 h-4" /> },
  { href: "https://x.com/ZoikoShield", label: "X (Twitter)", icon: <XIcon /> },
  { href: "https://www.facebook.com/zoikoshield/", label: "Facebook", icon: <Facebook className="w-4 h-4" /> },
  { href: "https://www.instagram.com/zoikoshield/", label: "Instagram", icon: <Instagram className="w-4 h-4" /> },
  { href: "https://in.pinterest.com/zoikoshield/", label: "Pinterest", icon: <PinterestIcon /> },
];

type FooterColumn = { title: string; links: { label: string; href: string }[] };

const columns: FooterColumn[] = [
  {
    title: "Platform",
    links: [
      { label: "Platform overview", href: "/platform-overview" },
      { label: "Architecture", href: "/architecture" },
      { label: "Capabilities", href: "/features" },
      { label: "Deployment models", href: "/how-zoikoshield-works" },
      { label: "Plans & pricing", href: "/pricing" },
    ],
  },
  {
    title: "Evidence & Assurance",
    links: [
      { label: "Continuous assurance", href: "/continuous-assurance" },
      { label: "Control monitoring", href: "/compliance-control-plane" },
      { label: "Evidence management", href: "/evidence-ledger-verification" },
      { label: "Audit readiness", href: "/prepare-for-audit" },
      { label: "Framework mapping", href: "/framework-coverage" },
    ],
  },
  {
    title: "Detection & Response",
    links: [
      { label: "Threat detection", href: "/detection-and-response" },
      { label: "Threat intelligence", href: "/security-analytics" },
      { label: "Incident management", href: "/case-management" },
      { label: "Response orchestration", href: "/governed-response" },
      { label: "Investigation workflows", href: "/investigation-assistant" },
    ],
  },
  {
    title: "AI & Risk Intelligence",
    links: [
      { label: "AI-assisted analysis", href: "/ai-security-governance" },
      { label: "Risk intelligence", href: "/risk-intelligence" },
      { label: "AI governance", href: "/govern-ai-risk" },
      { label: "Human oversight", href: "/ai-decision-rights" },
      { label: "Risk assessment", href: "/executive-risk-intelligence" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Implementation", href: "/services" },
      { label: "Configuration", href: "/managed-defense" },
      { label: "Integration assistance", href: "/request-an-integration" },
      { label: "Customer enablement", href: "/vciso-advisory" },
      { label: "Service catalogue", href: "/compare-starting-paths" },
    ],
  },
  {
    title: "Solutions by Need",
    links: [
      { label: "Cyber risk management", href: "/report-risk-to-the-board" },
      { label: "Compliance automation", href: "/prove-controls-continuously" },
      { label: "Security operations", href: "/consolidate-security-operations" },
      { label: "Audit & assurance", href: "/prepare-for-audit" },
      { label: "Digital trust", href: "/trust-center" },
    ],
  },
  {
    title: "Industries & Sector Packs",
    links: [
      { label: "Telecommunications", href: "/telecommunications" },
      { label: "Financial services", href: "/financial-service-fintech" },
      { label: "Healthcare", href: "/healthcare" },
      { label: "Public sector", href: "/government-regulated" },
      { label: "Technology & SaaS", href: "/b2b-saas" },
    ],
  },
  {
    title: "Integrations",
    links: [
      { label: "Integration catalogue", href: "/integration-catalog" },
      { label: "Identity providers", href: "/endpoint-identity-integrations" },
      { label: "Cloud & infrastructure", href: "/cloud-platform-integrations" },
      { label: "Security tooling", href: "/microsoft-ecosystem" },
      { label: "API integrations", href: "/request-an-integration" },
    ],
  },
  {
    title: "Developers & Docs",
    links: [
      { label: "Documentation", href: "/developers-documentation" },
      { label: "API reference", href: "/developers-documentation#api-reference" },
      { label: "Getting started", href: "/developers-documentation#getting-started" },
      { label: "Integration guides", href: "/developers-webhooks" },
      { label: "Release notes", href: "/developer-release-notes" },
    ],
  },
  {
    title: "Resources & Education",
    links: [
      { label: "Guides & frameworks", href: "/guides-framework" },
      { label: "Research & engineering blog", href: "/research-engineering-blog" },
      { label: "Security & compliance glossary", href: "/security-compliance-glossary" },
      { label: "How pricing works", href: "/how-pricing-works" },
      { label: "Knowledge centre", href: "/knowledge-centre" },
    ],
  },
  {
    title: "Trust & Security",
    links: [
      { label: "Trust Center", href: "/trust-center" },
      { label: "Security practices", href: "/security-trust-center" },
      { label: "Responsible AI", href: "/responsible-ai" },
      { label: "Privacy & data protection", href: "/privacy-data-protection" },
      { label: "Vulnerability disclosure", href: "/vulnerability-disclosure" },
    ],
  },
  {
    title: "Support & Status",
    links: [
      { label: "Support Center", href: "/support-center" },
      { label: "System status", href: "/system-status" },
      { label: "Contact support", href: "/contact-support" },
      { label: "Planned maintenance", href: "/planned-maintenance" },
      { label: "Help documentation", href: "/developers-documentation" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About ZoikoShield", href: "/about" },
      { label: "About Zoiko Tech", href: "/about-zoiko-tech" },
      { label: "Leadership", href: "/leadership" },
      { label: "Partners", href: "/partners" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Legal & Governance",
    links: [
      { label: "Legal notices", href: "/legal-notices" },
      { label: "Terms of service", href: "/terms-of-service" },
      { label: "Data processing", href: "/privacy-data-protection" },
      { label: "Subprocessors", href: "/subprocessors" },
      { label: "AI transparency", href: "/responsible-ai" },
    ],
  },
];

const headquarters = [
  {
    title: "Global Headquarters",
    lines: ["1401 21st Street, Suite R", "Sacramento, CA 95811", "United States"],
  },
  {
    title: "European Headquarters",
    lines: ["167–169 Great Portland Street", "5th Floor, London W1W 5PF", "United Kingdom"],
  },
  {
    title: "Asian Headquarters",
    lines: [
      "17, 2nd Floor, 7th Main Road",
      "II Stage, Hoysala Nagar, Indiranagar",
      "Bengaluru North, Bengaluru",
      "Karnataka 560038, India",
    ],
  },
  {
    title: "Pan African Headquarters",
    lines: ["9th Floor, 5th Street, Sandhurst", "Sandton, Johannesburg, Gauteng", "2196, South Africa"],
  },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-notice" },
  { label: "Website Terms", href: "/terms-of-service" },
  { label: "Cookie Policy", href: "/cookie-notice" },
  { label: "Cookie Settings", href: "/cookie-notice", highlight: true },
  { label: "Accessibility", href: "/accessibility-statement" },
];

export const Footer: React.FC = () => {
  return (
    <footer className="font-sans">
      {/* TOP BAND: brand, tagline, socials, CTAs */}
      <div className="bg-white border-t-4 border-[#C53B3B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col lg:flex-row lg:items-start gap-6 lg:gap-12">
          <Link href="/" className="shrink-0" aria-label="ZoikoShield home">
            <ZoikoLogo height={60} className="[&_img]:h-14" />
          </Link>

          <div className="flex-1 space-y-4">
            <div>
              <p className="text-lg sm:text-xl font-semibold text-[#0F2B3A]">
                Defensible cybersecurity for regulated digital operations.
              </p>
              <p className="text-sm text-gray-600 mt-1">
                Cybersecurity, trust, compliance and digital risk management.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {socialLinks.map(({ href, label, icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-8 h-8 rounded-full bg-[#0F2B3A] text-white flex items-center justify-center hover:bg-[#C53B3B] transition-colors"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/contact"
              className="px-4 py-2.5 rounded-md border border-gray-300 text-sm font-semibold text-[#0F2B3A] hover:border-[#0F2B3A] transition-colors"
            >
              Contact Sales
            </Link>
            <Link
              href="/book-a-demo"
              className="px-4 py-2.5 rounded-md bg-[#C53B3B] text-sm font-semibold text-white flex items-center gap-2 hover:bg-[#A92F2F] transition-colors"
            >
              Book a Demo <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* MAIN DARK SECTION */}
      <div className="bg-[#0F2B3A] text-gray-300">
        {/* LINK COLUMNS */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-x-6 gap-y-10">
            {columns.map((col) => (
              <div key={col.title}>
                <h4 className="text-white font-bold text-base leading-tight min-h-[2.5rem] flex items-end pb-3 border-b border-white/15">
                  {col.title}
                </h4>
                <ul className="mt-4 space-y-2.5 text-sm text-gray-300/90">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href} className="hover:text-white transition-colors">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* GLOBAL PRESENCE */}
        <div className="border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <p className="text-xs font-bold uppercase tracking-wider text-gray-300 mb-4">Global Presence</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {headquarters.map((hq) => (
                <div key={hq.title} className="border-l-2 border-[#C53B3B] pl-4">
                  <h5 className="text-[#E06B6B] font-bold text-base mb-2">{hq.title}</h5>
                  <p className="text-sm text-gray-200 leading-relaxed">
                    {hq.lines.map((line, i) => (
                      <React.Fragment key={i}>
                        {line}
                        {i < hq.lines.length - 1 && <br />}
                      </React.Fragment>
                    ))}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ENTITY STATEMENT */}
        <div className="border-t border-white/10 bg-[#0B2230]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-2 text-sm">
            <p className="font-semibold text-white">
              Zoiko Tech Inc. &nbsp;&middot;&nbsp; Developer and operator of ZoikoShield &nbsp;&middot;&nbsp; A Zoiko Group company.
            </p>
            <p className="text-xs text-gray-400">Contracting entity identified in the applicable agreement.</p>
          </div>

          {/* COPYRIGHT, LEGAL LINKS, LANGUAGE */}
          <div className="border-t border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
              <div className="space-y-3">
                <p className="text-xs text-gray-400">&copy; 2026 Zoiko Tech Inc. All rights reserved.</p>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
                  {legalLinks.map((link) => (
                    <Link
                      key={link.label}
                      href={link.href}
                      className={
                        link.highlight
                          ? "font-semibold text-[#E06B6B] hover:text-white transition-colors"
                          : "text-gray-300 hover:text-white transition-colors"
                      }
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2 text-sm">
                <span className="text-gray-300">Language</span>
                <button
                  type="button"
                  className="border border-white/20 rounded-md px-6 py-2 font-semibold text-white flex items-center gap-1 hover:border-white/40 transition-colors"
                >
                  English <ChevronDown className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
