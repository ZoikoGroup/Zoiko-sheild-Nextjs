"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ZoikoLogo } from "@/components/common/ZoikoLogo";
import { SiteSearch } from "@/components/layout/SiteSearch";
import {
  ChevronDown,
  Activity,
  Check,
  Globe,
  Headphones,
  ShieldCheck,
  Layers,
  CheckCircle2,
  Clock,
  Sliders,
  Shield,
  Plug,
  ArrowRight,
  ArrowRightLeft,
  BarChart3,
  Building2,
  CreditCard,
  Cloud,
  FileText,
  BookOpen,
  Bookmark,
  FlaskConical,
  Tag,
  User,
  Mail,
  Scale,
  LayoutGrid,
  SlidersVertical,
  TrendingUp,
  Calculator,
  HelpCircle,
  Users,
  Warehouse,
  Settings,
  Landmark,
} from "lucide-react";

type MenuKey =
  | "platform"
  | "services"
  | "solutions"
  | "pricing"
  | "resources"
  | "company";

const PLATFORM_LOGIN_URL = "https://app.zoikoshield.com/login";

const UTILITY_LINKS = [
  { href: "/trust-center", label: "Trust Center", Icon: Shield, desktopOnly: false },
  { href: "/system-status", label: "System Status", Icon: Activity, desktopOnly: false },
  { href: "/developers-documentation", label: "Documentation", Icon: FileText, desktopOnly: true },
  { href: "/partners", label: "Partners", Icon: Users, desktopOnly: true },
  { href: "/support-center", label: "Support", Icon: Headphones, desktopOnly: false },
];

export const Navbar: React.FC = () => {
  const [openMenu, setOpenMenu] = useState<MenuKey | null>(null);
  const pathname = usePathname();

  // Belt-and-suspenders: whenever the route changes (i.e. a link navigation
  // happened), force-close any open dropdown.
  useEffect(() => {
    setOpenMenu(null);
  }, [pathname]);

  const closeMenu = () => setOpenMenu(null);

  return (
    <header className="fixed top-0 z-50 w-full shadow-sm">
      {/* 1. Top Utility Header Bar */}
      <div className="bg-[#093A4B] text-white">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 min-h-8 py-1 lg:py-0 flex items-center justify-between lg:justify-end gap-2 font-medium">
          {/* Mobile Only Compliance Badges */}
          <div className="lg:hidden text-[10px] font-mono text-cyan-300 font-bold flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>SOC 2 Type II · ISO 27001 · HIPAA-Ready</span>
          </div>

          <div className="flex items-center gap-3 lg:gap-7 text-[11px] lg:text-[13px]">
            {UTILITY_LINKS.map(({ href, label, Icon, desktopOnly }) => (
              <Link
                key={href}
                href={href}
                onClick={closeMenu}
                className={`${desktopOnly ? "hidden lg:flex" : "flex"} items-center gap-1.5 text-white hover:text-[#FB9589] transition-colors`}
              >
                <Icon aria-hidden="true" className="w-4 h-4 hidden lg:inline" />
                <span>{label}</span>
              </Link>
            ))}

            <div className="hidden lg:flex items-center gap-3">
              {/* English is the only published language today */}
              <details
                className="relative group/lang"
                onMouseLeave={(e) => e.currentTarget.removeAttribute("open")}
              >
                <summary className="flex items-center gap-1.5 cursor-pointer list-none [&::-webkit-details-marker]:hidden hover:text-[#FB9589] transition-colors">
                  <Globe aria-hidden="true" className="w-4 h-4" />
                  <span>English</span>
                  <ChevronDown
                    aria-hidden="true"
                    className="w-3.5 h-3.5 transition-transform group-open/lang:rotate-180"
                  />
                </summary>
                <div className="absolute right-0 top-full pt-1.5 z-10">
                  <div className="flex items-center justify-between gap-6 rounded-lg bg-white px-4 py-2 text-[#020818] shadow-xl">
                    <span>English</span>
                    <Check aria-label="Selected" className="w-3.5 h-3.5 text-[#A52227]" />
                  </div>
                </div>
              </details>
              <span aria-hidden="true" className="h-4 w-px bg-white/60" />
              <a
                href={PLATFORM_LOGIN_URL}
                onClick={closeMenu}
                className="hover:text-[#FB9589] transition-colors"
              >
                Sign in
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Main Navigation Bar */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" onClick={closeMenu} className="flex items-center">
            <ZoikoLogo variant="light" />
          </Link>

          {/* Mobile Right Action Bar: Sign In + Book a Demo Button */}
          <div className="flex lg:hidden items-center gap-4">
            <a
              href={PLATFORM_LOGIN_URL}
              onClick={closeMenu}
              className="text-sm font-semibold text-[#020818] hover:text-[#A52227] transition-colors"
            >
              Sign In
            </a>
            <Link
              href="/book-a-demo"
              className="bg-[#A52227] hover:bg-[#8A1A1F] text-white px-4 py-2 rounded-md text-xs sm:text-sm font-semibold shadow-md hover:shadow-lg transition-all"
            >
              Book a Demo
            </Link>
          </div>

          {/* Navigation Links with Mega-Menu Dropdowns */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-8 text-sm xl:text-[15px] font-medium text-[#020818]">
            {/* ========================================= */}
            {/* 1. PLATFORM DROPDOWN */}
            {/* ========================================= */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu("platform")}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button className="flex items-center gap-1 hover:text-zoiko-primary py-4 transition-colors focus:outline-none font-semibold">
                <span>Platform</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    openMenu === "platform" ? "rotate-180" : ""
                  }`}
                />
              </button>

              <div
                className={`absolute top-full left-0 pt-2 w-[820px] -translate-x-12 animate-fadeIn ${
                  openMenu === "platform" ? "block" : "hidden"
                }`}
              >
                <div className="bg-white rounded-3xl shadow-2xl border border-zoiko-border p-6 space-y-4">
                  <div className="text-xs font-bold text-[#151B28] pb-3 border-b border-[#00000000]">
                    One control plane across your security estate.
                  </div>

                  <div className="grid grid-cols-12 gap-5">
                    {/* Left 6 items */}
                    <div className="col-span-8 grid grid-cols-2 gap-3">
                      <Link
                        href="/platform-overview"
                        onClick={closeMenu}
                        className="bg-[#F6F4EE] hover:bg-[#EFECE3] p-3.5 rounded-2xl border border-[#00000000] transition-all flex items-start gap-3 group/item"
                      >
                        <div className="w-8 h-8 rounded-xl bg-white text-[#2C6E63] border border-zoiko-border/50 flex items-center justify-center shrink-0 group-hover/item:text-[#C53B3B]">
                          <Layers className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-[#151B28] group-hover/item:text-[#C53B3B]">
                            Platform Overview
                          </div>
                          <p className="text-[11px] text-[#151B28]/60 mt-0.5 leading-tight">
                            The five layers, operating model, and boundaries.
                          </p>
                        </div>
                      </Link>

                      <Link
                        href="/compliance-control-plane"
                        onClick={closeMenu}
                        className="bg-[#F6F4EE] hover:bg-[#EFECE3] p-3.5 rounded-2xl border border-[#00000000] transition-all flex items-start gap-3 group/item"
                      >
                        <div className="w-8 h-8 rounded-xl bg-white text-[#2C6E63] border border-zoiko-border/50 flex items-center justify-center shrink-0 group-hover/item:text-[#C53B3B]">
                          <Sliders className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-[#151B28] group-hover/item:text-[#C53B3B]">
                            Compliance Control Plane
                          </div>
                          <p className="text-[11px] text-[#151B28]/60 mt-0.5 leading-tight">
                            Control library and auditor workspace.
                          </p>
                        </div>
                      </Link>

                      <Link
                        href="/evidence-ledger-verification"
                        onClick={closeMenu}
                        className="bg-[#F6F4EE] hover:bg-[#EFECE3] p-3.5 rounded-2xl border border-[#00000000] transition-all flex items-start gap-3 group/item"
                      >
                        <div className="w-8 h-8 rounded-xl bg-white text-[#2C6E63] border border-zoiko-border/50 flex items-center justify-center shrink-0 group-hover/item:text-[#C53B3B]">
                          <CheckCircle2 className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-[#151B28] group-hover/item:text-[#C53B3B]">
                            Evidence & Verification
                          </div>
                          <p className="text-[11px] text-[#151B28]/60 mt-0.5 leading-tight">
                            Lineage, integrity, and frozen packages.
                          </p>
                        </div>
                      </Link>

                      <Link
                        href="/ai-security-governance"
                        onClick={closeMenu}
                        className="bg-[#F6F4EE] hover:bg-[#EFECE3] p-3.5 rounded-2xl border border-[#00000000] transition-all flex items-start gap-3 group/item"
                      >
                        <div className="w-8 h-8 rounded-xl bg-white text-[#2C6E63] border border-zoiko-border/50 flex items-center justify-center shrink-0 group-hover/item:text-[#C53B3B]">
                          <Shield className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-[#151B28] group-hover/item:text-[#C53B3B]">
                            AI Security & Governance
                          </div>
                          <p className="text-[11px] text-[#151B28]/60 mt-0.5 leading-tight">
                            Human decision rights and kill switches.
                          </p>
                        </div>
                      </Link>

                      <Link
                        href="/detection-and-response"
                        onClick={closeMenu}
                        className="bg-[#F6F4EE] hover:bg-[#EFECE3] p-3.5 rounded-2xl border border-[#00000000] transition-all flex items-start gap-3 group/item"
                      >
                        <div className="w-8 h-8 rounded-xl bg-white text-[#2C6E63] border border-zoiko-border/50 flex items-center justify-center shrink-0 group-hover/item:text-[#C53B3B]">
                          <Clock className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-[#151B28] group-hover/item:text-[#C53B3B]">
                            Detection & Response
                          </div>
                          <p className="text-[11px] text-[#151B28]/60 mt-0.5 leading-tight">
                            Correlation, cases, and approvals.
                          </p>
                        </div>
                      </Link>

                      <Link
                        href="/integrations"
                        onClick={closeMenu}
                        className="bg-[#F6F4EE] hover:bg-[#EFECE3] p-3.5 rounded-2xl border border-[#00000000] transition-all flex items-start gap-3 group/item"
                      >
                        <div className="w-8 h-8 rounded-xl bg-white text-[#2C6E63] border border-zoiko-border/50 flex items-center justify-center shrink-0 group-hover/item:text-[#C53B3B]">
                          <Plug className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-[#151B28] group-hover/item:text-[#C53B3B]">
                            Integrations
                          </div>
                          <p className="text-[11px] text-[#151B28]/60 mt-0.5 leading-tight">
                            Connectors, permissions, and health states.
                          </p>
                        </div>
                      </Link>
                    </div>

                    {/* Right Proof Card */}
                    <div className="col-span-4 bg-[#E8F3F1] p-5 rounded-2xl border border-[#C5E3DF] flex flex-col justify-between space-y-4">
                      <div className="space-y-2">
                        <span className="text-[10px] font-mono font-bold text-[#2C6E63] tracking-widest uppercase">
                          ● PROOF
                        </span>
                        <h4 className="text-sm font-extrabold text-[#151B28]">
                          Verify it yourself
                        </h4>
                        <p className="text-xs text-[#151B28]/70 leading-relaxed">
                          Inspect the evidence model directly — the package
                          manifest, the verification flow, and its limitations.
                        </p>
                      </div>

                      <Link
                        href="/evidence-ledger-verification"
                        onClick={closeMenu}
                        className="text-xs font-bold text-[#2C6E63] hover:text-[#C53B3B] transition-colors flex items-center gap-1"
                      >
                        <span>See the evidence model</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ========================================= */}
            {/* 2. SOLUTIONS DROPDOWN */}
            {/* ========================================= */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu("solutions")}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button className="flex items-center gap-1 hover:text-zoiko-primary py-4 transition-colors focus:outline-none font-semibold">
                <span>Solutions</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    openMenu === "solutions" ? "rotate-180" : ""
                  }`}
                />
              </button>

              <div
                className={`absolute top-full left-0 pt-2 w-[720px] -translate-x-24 animate-fadeIn ${
                  openMenu === "solutions" ? "block" : "hidden"
                }`}
              >
                <div className="bg-white rounded-3xl shadow-2xl border border-zoiko-border p-6 space-y-4">
                  <div className="text-xs font-bold text-[#151B28] pb-3 border-b border-[#00000000]">
                    Start from the outcome or the operating environment.
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    {/* Column 1: BY NEED */}
                    <div className="space-y-3">
                      <span className="text-[10px] font-mono font-bold text-gray-500 uppercase tracking-wider block mb-2">
                        BY NEED
                      </span>

                      <Link
                        href="/prove-controls-continuously"
                        onClick={closeMenu}
                        className="bg-[#F6F4EE] hover:bg-[#EFECE3] p-3.5 rounded-2xl border border-[#00000000] transition-all flex items-start gap-3 group/item block"
                      >
                        <div className="w-8 h-8 rounded-xl bg-white text-[#2C6E63] border border-zoiko-border/50 flex items-center justify-center shrink-0 group-hover/item:text-[#C53B3B]">
                          <CheckCircle2 className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-[#151B28] group-hover/item:text-[#C53B3B]">
                            Prove controls continuously
                          </div>
                          <p className="text-[11px] text-[#151B28]/60 mt-0.5 leading-tight">
                            Evidence gaps, control testing, and audit package.
                          </p>
                        </div>
                      </Link>

                      <Link
                        href="/consolidate-security-operations"
                        onClick={closeMenu}
                        className="bg-[#F6F4EE] hover:bg-[#EFECE3] p-3.5 rounded-2xl border border-[#00000000] transition-all flex items-start gap-3 group/item block"
                      >
                        <div className="w-8 h-8 rounded-xl bg-white text-[#2C6E63] border border-zoiko-border/50 flex items-center justify-center shrink-0 group-hover/item:text-[#C53B3B]">
                          <Layers className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-[#151B28] group-hover/item:text-[#C53B3B]">
                            Consolidate security operations
                          </div>
                          <p className="text-[11px] text-[#151B28]/60 mt-0.5 leading-tight">
                            Correlated context and governed response.
                          </p>
                        </div>
                      </Link>

                      <Link
                        href="/report-risk-to-the-board"
                        onClick={closeMenu}
                        className="bg-[#F6F4EE] hover:bg-[#EFECE3] p-3.5 rounded-2xl border border-[#00000000] transition-all flex items-start gap-3 group/item block"
                      >
                        <div className="w-8 h-8 rounded-xl bg-white text-[#2C6E63] border border-zoiko-border/50 flex items-center justify-center shrink-0 group-hover/item:text-[#C53B3B]">
                          <BarChart3 className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-[#151B28] group-hover/item:text-[#C53B3B]">
                            Report risk to leadership
                          </div>
                          <p className="text-[11px] text-[#151B28]/60 mt-0.5 leading-tight">
                            Evidence drill-down and Board reporting.
                          </p>
                        </div>
                      </Link>
                    </div>

                    {/* Column 2: BY MARKET */}
                    <div className="space-y-3">
                      <span className="text-[10px] font-mono font-bold text-gray-500 uppercase tracking-wider block mb-2">
                        BY MARKET
                      </span>

                      <Link
                        href="/financial-service-fintech"
                        onClick={closeMenu}
                        className="bg-[#F6F4EE] hover:bg-[#EFECE3] p-3.5 rounded-2xl border border-[#00000000] transition-all flex items-start gap-3 group/item block"
                      >
                        <div className="w-8 h-8 rounded-xl bg-white text-[#2C6E63] border border-zoiko-border/50 flex items-center justify-center shrink-0 group-hover/item:text-[#C53B3B]">
                          <Building2 className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-[#151B28] group-hover/item:text-[#C53B3B]">
                            Financial Services & Fintech
                          </div>
                          <p className="text-[11px] text-[#151B28]/60 mt-0.5 leading-tight">
                            Operational resilience and evidence pressure.
                          </p>
                        </div>
                      </Link>

                      <Link
                        href="/payments-insurance"
                        onClick={closeMenu}
                        className="bg-[#F6F4EE] hover:bg-[#EFECE3] p-3.5 rounded-2xl border border-[#00000000] transition-all flex items-start gap-3 group/item block"
                      >
                        <div className="w-8 h-8 rounded-xl bg-white text-[#2C6E63] border border-zoiko-border/50 flex items-center justify-center shrink-0 group-hover/item:text-[#C53B3B]">
                          <CreditCard className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-[#151B28] group-hover/item:text-[#C53B3B]">
                            Payments & Insurance
                          </div>
                          <p className="text-[11px] text-[#151B28]/60 mt-0.5 leading-tight">
                            Sensitive transactions and supplier requirements.
                          </p>
                        </div>
                      </Link>

                      <Link
                        href="/b2b-saas"
                        onClick={closeMenu}
                        className="bg-[#F6F4EE] hover:bg-[#EFECE3] p-3.5 rounded-2xl border border-[#00000000] transition-all flex items-start gap-3 group/item block"
                      >
                        <div className="w-8 h-8 rounded-xl bg-white text-[#2C6E63] border border-zoiko-border/50 flex items-center justify-center shrink-0 group-hover/item:text-[#C53B3B]">
                          <Cloud className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-[#151B28] group-hover/item:text-[#C53B3B]">
                            SaaS, Cloud & AI Providers
                          </div>
                          <p className="text-[11px] text-[#151B28]/60 mt-0.5 leading-tight">
                            Enterprise trust and AI governance at scale.
                          </p>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ========================================= */}
            {/* 3. SERVICES DROPDOWN */}
            {/* ========================================= */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu("services")}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button className="flex items-center gap-1 hover:text-zoiko-primary py-4 transition-colors focus:outline-none font-semibold">
                <span>Services</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    openMenu === "services" ? "rotate-180" : ""
                  }`}
                />
              </button>

              <div
                className={`absolute top-full left-0 pt-2 w-[900px] -translate-x-[250px] animate-fadeIn ${
                  openMenu === "services" ? "block" : "hidden"
                }`}
              >
                <div className="bg-white rounded-3xl shadow-2xl border border-zoiko-border p-6 space-y-4">
                  <div className="text-xs font-bold text-[#151B28] pb-3 border-b border-[#00000000]">
                    Three ways to start. One governed operating model.
                  </div>

                  {/* Top 3 Cards Row */}
                  <div className="grid grid-cols-3 gap-4">
                    {/* Managed Defense */}
                    <div className="bg-[#F6F4EE] p-5 rounded-2xl border border-[#00000000] space-y-3 flex flex-col justify-between">
                      <div className="space-y-2">
                        <div className="w-8 h-8 rounded-xl bg-white text-[#2C6E63] border border-zoiko-border/50 flex items-center justify-center">
                          <Shield className="w-4 h-4" />
                        </div>
                        <h4 className="text-sm font-bold text-[#151B28]">
                          Managed Defense
                        </h4>
                        <p className="text-xs text-[#151B28]/60 leading-relaxed">
                          Managed detection, investigation, and governed
                          response with evidence linked to material decisions.
                        </p>
                      </div>

                      <Link href="/managed-defense" onClick={closeMenu}>
                        <button className="w-full bg-[#0E2C38] hover:bg-[#153e4f] text-white py-2 px-4 rounded-xl text-xs font-bold transition-colors">
                          Explore Managed Defense
                        </button>
                      </Link>
                    </div>

                    {/* Continuous Assurance */}
                    <div className="bg-[#F6F4EE] p-5 rounded-2xl border border-[#00000000] space-y-3 flex flex-col justify-between">
                      <div className="space-y-2">
                        <div className="w-8 h-8 rounded-xl bg-white text-[#2C6E63] border border-zoiko-border/50 flex items-center justify-center">
                          <CheckCircle2 className="w-4 h-4 text-[#2C6E63]" />
                        </div>
                        <h4 className="text-sm font-bold text-[#151B28]">
                          Continuous Assurance
                        </h4>
                        <p className="text-xs text-[#151B28]/60 leading-relaxed">
                          Control monitoring, evidence operations, assessment
                          workflows, and auditor access.
                        </p>
                      </div>

                      <Link href="/continuous-assurance" onClick={closeMenu}>
                        <button className="w-full bg-[#0E2C38] hover:bg-[#153e4f] text-white py-2 px-4 rounded-xl text-xs font-bold transition-colors">
                          Explore Continuous Assurance
                        </button>
                      </Link>
                    </div>

                    {/* vCISO & Advisory */}
                    <div className="bg-[#F6F4EE] p-5 rounded-2xl border border-[#00000000] space-y-3 flex flex-col justify-between">
                      <div className="space-y-2">
                        <div className="w-8 h-8 rounded-xl bg-white text-[#2C6E63] border border-zoiko-border/50 flex items-center justify-center">
                          <ShieldCheck className="w-4 h-4 text-[#2C6E63]" />
                        </div>
                        <h4 className="text-sm font-bold text-[#151B28]">
                          vCISO & Advisory
                        </h4>
                        <p className="text-xs text-[#151B28]/60 leading-relaxed">
                          Structured security-leadership support with named
                          scope, cadence, evidence and clear customer authority.
                        </p>
                      </div>

                      <Link href="/vciso-advisory" onClick={closeMenu}>
                        <button className="w-full bg-[#0E2C38] hover:bg-[#153e4f] text-white py-2 px-4 rounded-xl text-xs font-bold transition-colors">
                          Explore vCISO & Advisory
                        </button>
                      </Link>
                    </div>
                  </div>

                  {/* Bottom Full-Width Card */}
                  <Link
                    href="/compare-starting-paths"
                    onClick={closeMenu}
                    className="block bg-[#F6F4EE] hover:bg-[#EFECE3] p-4 rounded-2xl border border-[#00000000] transition-all group/item"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-xl bg-white text-[#2C6E63] border border-zoiko-border/50 flex items-center justify-center shrink-0 group-hover/item:text-[#C53B3B]">
                        <ArrowRightLeft className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-[#151B28] group-hover/item:text-[#C53B3B]">
                          Compare starting paths
                        </div>
                        <p className="text-[11px] text-[#151B28]/60 mt-0.5">
                          Buyer fit, scope, dependencies, and expansion path.
                        </p>
                      </div>
                    </div>
                  </Link>
                </div>
              </div>
            </div>

            {/* ========================================= */}
            {/* 4. PLANS & PRICING DROPDOWN (NEW) */}
            {/* ========================================= */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu("pricing")}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button
                className={`flex items-center gap-1 py-[14px] border-b-2 transition-colors focus:outline-none font-semibold ${
                  openMenu === "pricing"
                    ? "text-[#C53B3B] border-[#C53B3B]"
                    : "border-transparent hover:text-zoiko-primary"
                }`}
              >
                <span>Plans & Pricing</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    openMenu === "pricing" ? "rotate-180" : ""
                  }`}
                />
              </button>

              <div
                className={`absolute top-full left-0 pt-2 w-[1000px] -translate-x-[440px] animate-fadeIn ${
                  openMenu === "pricing" ? "block" : "hidden"
                }`}
              >
                <div className="bg-white rounded-3xl shadow-2xl border border-zoiko-border p-6">
                  <div className="grid grid-cols-3">
                    {/* Column 1: PLANS & PRICING */}
                    <div className="space-y-3 pr-6">
                      <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block mb-3">
                        PLANS & PRICING
                      </span>

                      <Link
                        href="/pricing"
                        onClick={closeMenu}
                        className="bg-[#EFECE3] hover:bg-[#E8E4D8] p-3.5 rounded-2xl border border-[#00000000] transition-all flex items-start gap-3 group/item"
                      >
                        <div className="w-8 h-8 rounded-lg bg-[#DEDFDA] text-[#151B28] flex items-center justify-center shrink-0 group-hover/item:text-[#C53B3B]">
                          <FileText className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-[#151B28] group-hover/item:text-[#C53B3B]">
                            Overview
                          </div>
                          <p className="text-[11px] text-[#151B28]/60 mt-0.5 leading-tight">
                            Understand our plans and approach.
                          </p>
                        </div>
                      </Link>

                      <Link
                        href="/compare-plans"
                        onClick={closeMenu}
                        className="bg-[#EFECE3] hover:bg-[#E8E4D8] p-3.5 rounded-2xl border border-[#00000000] transition-all flex items-start gap-3 group/item"
                      >
                        <div className="w-8 h-8 rounded-lg bg-[#DEDFDA] text-[#151B28] flex items-center justify-center shrink-0 group-hover/item:text-[#C53B3B]">
                          <Scale className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-[#151B28] group-hover/item:text-[#C53B3B]">
                            Compare Plans
                          </div>
                          <p className="text-[11px] text-[#151B28]/60 mt-0.5 leading-tight">
                            See what&apos;s included across all plans.
                          </p>
                        </div>
                      </Link>

                      <Link
                        href="/features"
                        onClick={closeMenu}
                        className="bg-[#EFECE3] hover:bg-[#E8E4D8] p-3.5 rounded-2xl border border-[#00000000] transition-all flex items-start gap-3 group/item"
                      >
                        <div className="w-8 h-8 rounded-lg bg-[#DEDFDA] text-[#151B28] flex items-center justify-center shrink-0 group-hover/item:text-[#C53B3B]">
                          <LayoutGrid className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-[#151B28] group-hover/item:text-[#C53B3B]">
                            Features
                          </div>
                          <p className="text-[11px] text-[#151B28]/60 mt-0.5 leading-tight">
                            Explore platform capabilities by plan.
                          </p>
                        </div>
                      </Link>

                      <Link
                        href="/pricing-add-ons"
                        onClick={closeMenu}
                        className="bg-[#EFECE3] hover:bg-[#E8E4D8] p-3.5 rounded-2xl border border-[#00000000] transition-all flex items-start gap-3 group/item"
                      >
                        <div className="w-8 h-8 rounded-lg bg-[#DEDFDA] text-[#151B28] flex items-center justify-center shrink-0 group-hover/item:text-[#C53B3B]">
                          <SlidersVertical className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-[#151B28] group-hover/item:text-[#C53B3B]">
                            Add-ons
                          </div>
                          <p className="text-[11px] text-[#151B28]/60 mt-0.5 leading-tight">
                            Extend your security program with optional add-ons.
                          </p>
                        </div>
                      </Link>

                      <Link
                        href="/pricing-enterprise"
                        onClick={closeMenu}
                        className="bg-[#EFECE3] hover:bg-[#E8E4D8] p-3.5 rounded-2xl border border-[#00000000] transition-all flex items-start gap-3 group/item"
                      >
                        <div className="w-8 h-8 rounded-lg bg-[#DEDFDA] text-[#151B28] flex items-center justify-center shrink-0 group-hover/item:text-[#C53B3B]">
                          <Building2 className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-[#151B28] group-hover/item:text-[#C53B3B]">
                            Enterprise
                          </div>
                          <p className="text-[11px] text-[#151B28]/60 mt-0.5 leading-tight">
                            Custom solutions for complex requirements.
                          </p>
                        </div>
                      </Link>
                    </div>

                    {/* Column 2: PRICING TOOLS */}
                    <div className="space-y-3 px-6 border-l border-[#F3F4F6]">
                      <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block mb-3">
                        PRICING TOOLS
                      </span>

                      <Link
                        href="/roi-calculator"
                        onClick={closeMenu}
                        className="bg-[#EFECE3] hover:bg-[#E8E4D8] p-3.5 rounded-2xl border border-[#00000000] transition-all flex items-start gap-3 group/item"
                      >
                        <div className="w-8 h-8 rounded-lg bg-[#DEDFDA] text-[#151B28] flex items-center justify-center shrink-0 group-hover/item:text-[#C53B3B]">
                          <TrendingUp className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-[#151B28] group-hover/item:text-[#C53B3B]">
                            ROI Calculator
                          </div>
                          <p className="text-[11px] text-[#151B28]/60 mt-0.5 leading-tight">
                            Quantify the value of Zoiko Shield.
                          </p>
                        </div>
                      </Link>

                      <Link
                        href="/cost-estimator"
                        onClick={closeMenu}
                        className="bg-[#EFECE3] hover:bg-[#E8E4D8] p-3.5 rounded-2xl border border-[#00000000] transition-all flex items-start gap-3 group/item"
                      >
                        <div className="w-8 h-8 rounded-lg bg-[#DEDFDA] text-[#151B28] flex items-center justify-center shrink-0 group-hover/item:text-[#C53B3B]">
                          <Calculator className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-[#151B28] group-hover/item:text-[#C53B3B]">
                            Estimate Your Cost
                          </div>
                          <p className="text-[11px] text-[#151B28]/60 mt-0.5 leading-tight">
                            Get a tailored estimate in minutes.
                          </p>
                        </div>
                      </Link>

                      <Link
                        href="/total-cost-of-ownership"
                        onClick={closeMenu}
                        className="bg-[#EFECE3] hover:bg-[#E8E4D8] p-3.5 rounded-2xl border border-[#00000000] transition-all flex items-start gap-3 group/item"
                      >
                        <div className="w-8 h-8 rounded-lg bg-[#DEDFDA] text-[#151B28] flex items-center justify-center shrink-0 group-hover/item:text-[#C53B3B]">
                          <Clock className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-[#151B28] group-hover/item:text-[#C53B3B]">
                            Total Cost of Ownership
                          </div>
                          <p className="text-[11px] text-[#151B28]/60 mt-0.5 leading-tight">
                            See the long-term value and cost savings.
                          </p>
                        </div>
                      </Link>

                      <Link
                        href="/pricing-faq"
                        onClick={closeMenu}
                        className="bg-[#EFECE3] hover:bg-[#E8E4D8] p-3.5 rounded-2xl border border-[#00000000] transition-all flex items-start gap-3 group/item"
                      >
                        <div className="w-8 h-8 rounded-lg bg-[#DEDFDA] text-[#151B28] flex items-center justify-center shrink-0 group-hover/item:text-[#C53B3B]">
                          <HelpCircle className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-[#151B28] group-hover/item:text-[#C53B3B]">
                            Pricing FAQ
                          </div>
                          <p className="text-[11px] text-[#151B28]/60 mt-0.5 leading-tight">
                            Answers to common pricing questions.
                          </p>
                        </div>
                      </Link>
                    </div>

                    {/* Column 3: FOR DIFFERENT TEAMS */}
                    <div className="space-y-3 pl-6 border-l border-[#F3F4F6]">
                      <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block mb-3">
                        FOR DIFFERENT TEAMS
                      </span>

                      <Link
                        href="/pricing/smb-growth"
                        onClick={closeMenu}
                        className="bg-[#EFECE3] hover:bg-[#E8E4D8] p-3.5 rounded-2xl border border-[#00000000] transition-all flex items-start gap-3 group/item"
                      >
                        <div className="w-8 h-8 rounded-lg bg-[#DEDFDA] text-[#151B28] flex items-center justify-center shrink-0 group-hover/item:text-[#C53B3B]">
                          <Users className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-[#151B28] group-hover/item:text-[#C53B3B]">
                            SMB & Growth
                          </div>
                          <p className="text-[11px] text-[#151B28]/60 mt-0.5 leading-tight">
                            Scalable security for growing businesses.
                          </p>
                        </div>
                      </Link>

                      <Link
                        href="/mid-market"
                        onClick={closeMenu}
                        className="bg-[#EFECE3] hover:bg-[#E8E4D8] p-3.5 rounded-2xl border border-[#00000000] transition-all flex items-start gap-3 group/item"
                      >
                        <div className="w-8 h-8 rounded-lg bg-[#DEDFDA] text-[#151B28] flex items-center justify-center shrink-0 group-hover/item:text-[#C53B3B]">
                          <Building2 className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-[#151B28] group-hover/item:text-[#C53B3B]">
                            Mid-Market
                          </div>
                          <p className="text-[11px] text-[#151B28]/60 mt-0.5 leading-tight">
                            Built for expanding organizations.
                          </p>
                        </div>
                      </Link>

                      <Link
                        href="/pricing/enterprise"
                        onClick={closeMenu}
                        className="bg-[#EFECE3] hover:bg-[#E8E4D8] p-3.5 rounded-2xl border border-[#00000000] transition-all flex items-start gap-3 group/item"
                      >
                        <div className="w-8 h-8 rounded-lg bg-[#DEDFDA] text-[#151B28] flex items-center justify-center shrink-0 group-hover/item:text-[#C53B3B]">
                          <Warehouse className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-[#151B28] group-hover/item:text-[#C53B3B]">
                            Enterprise
                          </div>
                          <p className="text-[11px] text-[#151B28]/60 mt-0.5 leading-tight">
                            Advanced control and scale for global enterprises.
                          </p>
                        </div>
                      </Link>

                      <Link
                        href="/managed-service-providers"
                        onClick={closeMenu}
                        className="bg-[#EFECE3] hover:bg-[#E8E4D8] p-3.5 rounded-2xl border border-[#00000000] transition-all flex items-start gap-3 group/item"
                      >
                        <div className="w-8 h-8 rounded-lg bg-[#DEDFDA] text-[#151B28] flex items-center justify-center shrink-0 group-hover/item:text-[#C53B3B]">
                          <Settings className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-[#151B28] group-hover/item:text-[#C53B3B]">
                            Managed Service Providers
                          </div>
                          <p className="text-[11px] text-[#151B28]/60 mt-0.5 leading-tight">
                            Deliver greater value to your clients.
                          </p>
                        </div>
                      </Link>

                      <Link
                        href="/government-regulated"
                        onClick={closeMenu}
                        className="bg-[#EFECE3] hover:bg-[#E8E4D8] p-3.5 rounded-2xl border border-[#00000000] transition-all flex items-start gap-3 group/item"
                      >
                        <div className="w-8 h-8 rounded-lg bg-[#DEDFDA] text-[#151B28] flex items-center justify-center shrink-0 group-hover/item:text-[#C53B3B]">
                          <Landmark className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-[#151B28] group-hover/item:text-[#C53B3B]">
                            Government & Regulated
                          </div>
                          <p className="text-[11px] text-[#151B28]/60 mt-0.5 leading-tight">
                            Meet strict compliance and mission requirements.
                          </p>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ========================================= */}
            {/* 5. RESOURCES DROPDOWN */}
            {/* ========================================= */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu("resources")}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button className="flex items-center gap-1 hover:text-zoiko-primary py-4 transition-colors focus:outline-none font-semibold">
                <span>Resources</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    openMenu === "resources" ? "rotate-180" : ""
                  }`}
                />
              </button>

              <div
                className={`absolute top-full left-0 pt-2 w-[720px] -translate-x-[306px] animate-fadeIn ${
                  openMenu === "resources" ? "block" : "hidden"
                }`}
              >
                <div className="bg-white rounded-3xl shadow-2xl border border-zoiko-border p-6 space-y-4">
                  <div className="text-xs font-bold text-[#151B28] pb-3 border-b border-[#00000000]">
                    Use the product, verify the claims, and understand the
                    architecture.
                  </div>

                  <div className="grid grid-cols-2 gap-3.5">
                    <Link
                      href="/developers-documentation"
                      onClick={closeMenu}
                      className="bg-[#F6F4EE] hover:bg-[#EFECE3] p-3.5 rounded-2xl border border-[#00000000] transition-all flex items-start gap-3 group/item"
                    >
                      <div className="w-8 h-8 rounded-xl bg-white text-[#2C6E63] border border-zoiko-border/50 flex items-center justify-center shrink-0 group-hover/item:text-[#C53B3B]">
                        <FileText className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-[#151B28] group-hover/item:text-[#C53B3B]">
                          Documentation
                        </div>
                        <p className="text-[11px] text-[#151B28]/60 mt-0.5 leading-tight">
                          API reference, connector guides, release notes.
                        </p>
                      </div>
                    </Link>

                    <Link
                      href="/verify-evidence"
                      onClick={closeMenu}
                      className="bg-[#F6F4EE] hover:bg-[#EFECE3] p-3.5 rounded-2xl border border-[#00000000] transition-all flex items-start gap-3 group/item"
                    >
                      <div className="w-8 h-8 rounded-xl bg-white text-[#2C6E63] border border-zoiko-border/50 flex items-center justify-center shrink-0 group-hover/item:text-[#C53B3B]">
                        <ShieldCheck className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-[#151B28] group-hover/item:text-[#C53B3B]">
                          Evidence Verifier
                        </div>
                        <p className="text-[11px] text-[#151B28]/60 mt-0.5 leading-tight">
                          Signed releases, checksums, and source.
                        </p>
                      </div>
                    </Link>

                    <Link
                      href="/guides-framework"
                      onClick={closeMenu}
                      className="bg-[#F6F4EE] hover:bg-[#EFECE3] p-3.5 rounded-2xl border border-[#00000000] transition-all flex items-start gap-3 group/item"
                    >
                      <div className="w-8 h-8 rounded-xl bg-white text-[#2C6E63] border border-zoiko-border/50 flex items-center justify-center shrink-0 group-hover/item:text-[#C53B3B]">
                        <BookOpen className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-[#151B28] group-hover/item:text-[#C53B3B]">
                          Guides & Frameworks
                        </div>
                        <p className="text-[11px] text-[#151B28]/60 mt-0.5 leading-tight">
                          Substantive guides with owners and review dates.
                        </p>
                      </div>
                    </Link>

                    <Link
                      href="/security-compliance-glossary"
                      onClick={closeMenu}
                      className="bg-[#F6F4EE] hover:bg-[#EFECE3] p-3.5 rounded-2xl border border-[#00000000] transition-all flex items-start gap-3 group/item"
                    >
                      <div className="w-8 h-8 rounded-xl bg-white text-[#2C6E63] border border-zoiko-border/50 flex items-center justify-center shrink-0 group-hover/item:text-[#C53B3B]">
                        <Bookmark className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-[#151B28] group-hover/item:text-[#C53B3B]">
                          Security & Compliance Glossary
                        </div>
                        <p className="text-[11px] text-[#151B28]/60 mt-0.5 leading-tight">
                          Controlled definitions for buyers and auditors.
                        </p>
                      </div>
                    </Link>

                    <Link
                      href="/research-engineering-blog"
                      onClick={closeMenu}
                      className="bg-[#F6F4EE] hover:bg-[#EFECE3] p-3.5 rounded-2xl border border-[#00000000] transition-all flex items-start gap-3 group/item"
                    >
                      <div className="w-8 h-8 rounded-xl bg-white text-[#2C6E63] border border-zoiko-border/50 flex items-center justify-center shrink-0 group-hover/item:text-[#C53B3B]">
                        <FlaskConical className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-[#151B28] group-hover/item:text-[#C53B3B]">
                          Research & Engineering
                        </div>
                        <p className="text-[11px] text-[#151B28]/60 mt-0.5 leading-tight">
                          Architecture decisions and release analysis.
                        </p>
                      </div>
                    </Link>

                    <Link
                      href="/how-pricing-works"
                      onClick={closeMenu}
                      className="bg-[#F6F4EE] hover:bg-[#EFECE3] p-3.5 rounded-2xl border border-[#00000000] transition-all flex items-start gap-3 group/item"
                    >
                      <div className="w-8 h-8 rounded-xl bg-white text-[#2C6E63] border border-zoiko-border/50 flex items-center justify-center shrink-0 group-hover/item:text-[#C53B3B]">
                        <Tag className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-[#151B28] group-hover/item:text-[#C53B3B]">
                          How pricing works
                        </div>
                        <p className="text-[11px] text-[#151B28]/60 mt-0.5 leading-tight">
                          Metrics, packaging logic, and cost drivers.
                        </p>
                      </div>
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* ========================================= */}
            {/* 6. COMPANY DROPDOWN */}
            {/* ========================================= */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu("company")}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button className="flex items-center gap-1 hover:text-zoiko-primary py-4 transition-colors focus:outline-none font-semibold">
                <span>Company</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    openMenu === "company" ? "rotate-180" : ""
                  }`}
                />
              </button>

              <div
                className={`absolute top-full left-0 pt-2 w-[680px] -translate-x-[375px] animate-fadeIn ${
                  openMenu === "company" ? "block" : "hidden"
                }`}
              >
                <div className="bg-white rounded-3xl shadow-2xl border border-zoiko-border p-6 space-y-4">
                  <div className="text-xs font-bold text-[#151B28] pb-3 border-b border-[#00000000]">
                    Entity clarity, accountability, and trust.
                  </div>

                  <div className="grid grid-cols-2 gap-3.5">
                    <Link
                      href="/about-zoiko-tech"
                      onClick={closeMenu}
                      className="bg-[#F6F4EE] hover:bg-[#EFECE3] p-3.5 rounded-2xl border border-[#00000000] transition-all flex items-start gap-3 group/item"
                    >
                      <div className="w-8 h-8 rounded-xl bg-white text-[#2C6E63] border border-zoiko-border/50 flex items-center justify-center shrink-0 group-hover/item:text-[#C53B3B]">
                        <Building2 className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-[#151B28] group-hover/item:text-[#C53B3B]">
                          About Zoiko Tech
                        </div>
                        <p className="text-[11px] text-[#151B28]/60 mt-0.5 leading-tight">
                          Relationship to Zoiko Tech and Zoiko Group.
                        </p>
                      </div>
                    </Link>

                    <Link
                      href="/trust-center"
                      onClick={closeMenu}
                      className="bg-[#F6F4EE] hover:bg-[#EFECE3] p-3.5 rounded-2xl border border-[#00000000] transition-all flex items-start gap-3 group/item"
                    >
                      <div className="w-8 h-8 rounded-xl bg-white text-[#2C6E63] border border-zoiko-border/50 flex items-center justify-center shrink-0 group-hover/item:text-[#C53B3B]">
                        <ShieldCheck className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-[#151B28] group-hover/item:text-[#C53B3B]">
                          Trust Center
                        </div>
                        <p className="text-[11px] text-[#151B28]/60 mt-0.5 leading-tight">
                          Security posture, subprocessors, and disclosure.
                        </p>
                      </div>
                    </Link>

                    <Link
                      href="/leadership"
                      onClick={closeMenu}
                      className="bg-[#F6F4EE] hover:bg-[#EFECE3] p-3.5 rounded-2xl border border-[#00000000] transition-all flex items-start gap-3 group/item"
                    >
                      <div className="w-8 h-8 rounded-xl bg-white text-[#2C6E63] border border-zoiko-border/50 flex items-center justify-center shrink-0 group-hover/item:text-[#C53B3B]">
                        <User className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-[#151B28] group-hover/item:text-[#C53B3B]">
                          Leadership
                        </div>
                        <p className="text-[11px] text-[#151B28]/60 mt-0.5 leading-tight">
                          Named accountable leaders and responsibilities.
                        </p>
                      </div>
                    </Link>

                    <Link
                      href="/partners"
                      onClick={closeMenu}
                      className="bg-[#F6F4EE] hover:bg-[#EFECE3] p-3.5 rounded-2xl border border-[#00000000] transition-all flex items-start gap-3 group/item"
                    >
                      <div className="w-8 h-8 rounded-xl bg-white text-[#2C6E63] border border-zoiko-border/50 flex items-center justify-center shrink-0 group-hover/item:text-[#C53B3B]">
                        <Plug className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-[#151B28] group-hover/item:text-[#C53B3B]">
                          Partners
                        </div>
                        <p className="text-[11px] text-[#151B28]/60 mt-0.5 leading-tight">
                          Ecosystem alliance and technical integration.
                        </p>
                      </div>
                    </Link>

                    <Link
                      href="/contact"
                      onClick={closeMenu}
                      className="bg-[#F6F4EE] hover:bg-[#EFECE3] p-3.5 rounded-2xl border border-[#00000000] transition-all flex items-start gap-3 group/item"
                    >
                      <div className="w-8 h-8 rounded-xl bg-white text-[#2C6E63] border border-zoiko-border/50 flex items-center justify-center shrink-0 group-hover/item:text-[#C53B3B]">
                        <Mail className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-[#151B28] group-hover/item:text-[#C53B3B]">
                          Contact
                        </div>
                        <p className="text-[11px] text-[#151B28]/60 mt-0.5 leading-tight">
                          Sales, partnerships, press, and security routing.
                        </p>
                      </div>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </nav>

          {/* Right Action Items */}
          <div className="hidden lg:flex items-center gap-4">
            <SiteSearch />
            <span aria-hidden="true" className="h-6 w-px bg-[#020818]" />
            <Link
              href="/book-a-demo"
              onClick={closeMenu}
              className="bg-[#A52227] hover:bg-[#8A1A1F] text-white px-5 py-2.5 rounded-md text-sm font-semibold whitespace-nowrap transition-colors"
            >
              Book a Demo
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};
