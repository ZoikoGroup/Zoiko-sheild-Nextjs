"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ChevronRight, Search } from "lucide-react";
import {
  CAPABILITIES,
  DOMAINS,
  FILTER_STATES,
  JOBS,
  capabilityHref,
  type Capability,
  type DomainKey,
  type JobKey,
  type ReadinessState,
} from "./data";
import { Container, SectionHeading, StatePill, focusRing } from "./shared";

function toggle<T>(set: Set<T>, value: T) {
  const next = new Set(set);
  if (next.has(value)) next.delete(value);
  else next.add(value);
  return next;
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`rounded-full border px-3 py-1.5 text-[13px] font-medium transition-colors ${focusRing} ${
        active
          ? "border-[#143A4A] bg-[#143A4A] text-white"
          : "border-[#DCD6CA] bg-[#F5F3EE] text-[#3A3935] hover:border-[#C9C1AE] hover:bg-[#EFECE4]"
      }`}
    >
      {children}
    </button>
  );
}

function FilterGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div role="group" aria-label={label} className="mt-5">
      <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#56554F]">{label}</p>
      <div className="mt-2 flex flex-wrap gap-2">{children}</div>
    </div>
  );
}

function CapabilityCard({ c }: { c: Capability }) {
  const current = c.state === "Current";
  return (
    <article
      id={c.id}
      className={`flex flex-col rounded-xl border border-[#E3DCC9] p-5 ${current ? "bg-white" : "bg-[#F9F7F2]"}`}
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-base font-bold text-[#1B1B19]">{c.name}</h3>
        <StatePill state={c.state} />
      </div>
      <p className="mt-2 text-sm leading-relaxed text-[#56554F]">{c.description}</p>
      <dl className="mt-4 space-y-1.5 border-t border-[#ECE7DC] pt-4 text-[13px]">
        <div className="flex gap-3">
          <dt className="w-[84px] shrink-0 font-semibold text-[#1B1B19]">Authority</dt>
          <dd className="text-[#56554F]">{c.authority}</dd>
        </div>
        <div className="flex gap-3">
          <dt className="w-[84px] shrink-0 font-semibold text-[#1B1B19]">Prerequisite</dt>
          <dd className="text-[#56554F]">{c.prerequisite}</dd>
        </div>
      </dl>
      <div className="mt-auto flex items-center justify-between gap-3 pt-4">
        <span className="rounded-full border border-[#DCD6CA] bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#1B1B19]">
          {DOMAINS[c.domain].tag}
        </span>
        <Link
          href={capabilityHref(c)}
          aria-label={`Open capability: ${c.name}`}
          className={`group inline-flex items-center gap-1 rounded text-[13px] font-semibold text-[#C8382F] hover:text-[#9A2620] ${focusRing}`}
        >
          Open capability
          <ChevronRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </article>
  );
}

export function FeatureFinderSection() {
  const [query, setQuery] = useState("");
  const [jobs, setJobs] = useState<Set<JobKey>>(new Set());
  const [domains, setDomains] = useState<Set<DomainKey>>(new Set());
  const [states, setStates] = useState<Set<ReadinessState>>(new Set());

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CAPABILITIES.filter((c) => {
      if (jobs.size && !c.jobs.some((j) => jobs.has(j))) return false;
      if (domains.size && !domains.has(c.domain)) return false;
      if (states.size && !states.has(c.state)) return false;
      if (!q) return true;
      const haystack = [
        c.name,
        c.id,
        c.description,
        DOMAINS[c.domain].label,
        DOMAINS[c.domain].tag,
        ...c.jobs.map((j) => JOBS.find((x) => x.key === j)?.label ?? ""),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query, jobs, domains, states]);

  const hasFilters = query !== "" || jobs.size > 0 || domains.size > 0 || states.size > 0;
  const clearAll = () => {
    setQuery("");
    setJobs(new Set());
    setDomains(new Set());
    setStates(new Set());
  };

  return (
    <section id="feature-finder" aria-labelledby="features-finder-title" className="scroll-mt-20 bg-[#F5F1EA] py-16 sm:py-20">
      <Container>
        <SectionHeading
          id="features-finder-title"
          eyebrow="Feature finder"
          title="Find a capability by job, domain or state"
          intro="Results come only from approved public feature records. Draft, internal and roadmap-only capabilities are never discoverable here."
        />

        <div className="mt-8 rounded-2xl border border-[#E3DCC9] bg-white p-5 shadow-[0_12px_32px_-20px_rgba(20,33,43,0.35)] sm:p-6">
          <label htmlFor="feature-search" className="sr-only">
            Search capabilities
          </label>
          <div className="relative">
            <Search aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#77756F]" />
            <input
              id="feature-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name, job, domain or feature ID…"
              className="w-full rounded-lg border border-[#DCD6CA] bg-[#F5F3EE] py-2.5 pl-10 pr-4 text-sm text-[#1B1B19] placeholder:text-[#77756F] focus:border-[#D23C3C] focus:outline-none focus:ring-2 focus:ring-[#D23C3C]/20"
            />
          </div>

          <FilterGroup label="Job to be done">
            {JOBS.map((j) => (
              <Chip key={j.key} active={jobs.has(j.key)} onClick={() => setJobs((s) => toggle(s, j.key))}>
                {j.label}
              </Chip>
            ))}
          </FilterGroup>

          <FilterGroup label="Domain">
            {(Object.keys(DOMAINS) as DomainKey[]).map((d) => (
              <Chip key={d} active={domains.has(d)} onClick={() => setDomains((s) => toggle(s, d))}>
                {DOMAINS[d].label}
              </Chip>
            ))}
          </FilterGroup>

          <FilterGroup label="Readiness state">
            {FILTER_STATES.map((st) => (
              <Chip key={st} active={states.has(st)} onClick={() => setStates((s) => toggle(s, st))}>
                {st}
              </Chip>
            ))}
          </FilterGroup>

          <div className="mt-6 flex items-center justify-between border-t border-[#ECE7DC] pt-4 text-[13px]">
            <p aria-live="polite" className="text-[#56554F]">
              <span className="font-bold text-[#1B1B19]">{results.length}</span>{" "}
              {results.length === 1 ? "capability" : "capabilities"} shown
            </p>
            <button
              type="button"
              onClick={clearAll}
              disabled={!hasFilters}
              className={`rounded font-semibold text-[#C8382F] hover:text-[#9A2620] disabled:cursor-default disabled:text-[#C8382F]/50 ${focusRing}`}
            >
              Clear all filters
            </button>
          </div>
        </div>

        {results.length > 0 ? (
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((c) => (
              <CapabilityCard key={c.id} c={c} />
            ))}
          </div>
        ) : (
          <div className="mt-5 rounded-xl border border-dashed border-[#DCD6CA] bg-[#F9F7F2] px-6 py-10 text-center">
            <p className="text-base font-semibold text-[#1B1B19]">No approved public capability matches these filters.</p>
            <p className="mx-auto mt-2 max-w-lg text-sm text-[#56554F]">
              We don&apos;t pad results with draft or roadmap items. Try a different job or domain, or clear the filters.
            </p>
          </div>
        )}
      </Container>
    </section>
  );
}
