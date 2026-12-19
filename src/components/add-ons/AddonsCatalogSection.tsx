'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  COMMERCIAL_FILTERS,
  CONTEXT_FIELDS,
  DEMO_ADDON_RECORDS,
  ELIGIBILITY_FILTERS,
  INITIAL_CONTEXT_STATE,
  TYPE_FILTERS,
  resolveDemoEligibility,
  type AddonCommercialFilter,
  type AddonEligibilityFilter,
  type AddonTypeFilter,
  type ContextState,
  type DemoAddonRecord,
} from './data';

const ELIGIBILITY_BADGE_MAP: Record<
  Exclude<AddonEligibilityFilter, 'All'>,
  { bg: string; text: string }
> = {
  Eligible: { bg: '#EAF3EE', text: '#2F7D5B' },
  Prerequisite: { bg: '#F8F1DF', text: '#7A5600' },
  'Plan change': { bg: '#E9F0F6', text: '#2F6690' },
  Qualification: { bg: '#F0EBF5', text: '#6B4E8F' },
};

export function AddonsCatalogSection() {
  const [contextState, setContextState] = useState<ContextState>(INITIAL_CONTEXT_STATE);
  const [demoEnabled, setDemoEnabled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<AddonTypeFilter>('All');
  const [eligibilityFilter, setEligibilityFilter] = useState<AddonEligibilityFilter>('All');
  const [commercialFilter, setCommercialFilter] = useState<AddonCommercialFilter>('All');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const normalizedSearch = searchQuery.trim().toLowerCase();

  const filteredDemoRecords = demoEnabled
    ? DEMO_ADDON_RECORDS.filter((record) => {
        if (typeFilter !== 'All' && record.type !== typeFilter) return false;
        if (commercialFilter !== 'All' && record.commercial !== commercialFilter) return false;
        const resolvedEligibility = resolveDemoEligibility(record, contextState);
        if (eligibilityFilter !== 'All' && resolvedEligibility !== eligibilityFilter) return false;
        if (normalizedSearch) {
          const haystack = `${record.id} ${record.name} ${record.purpose}`.toLowerCase();
          if (!haystack.includes(normalizedSearch)) return false;
        }
        return true;
      })
    : [];

  return (
    <section id="catalog-finder" className="w-full bg-[#F5F4EF] py-10">
      <div className="mx-auto max-w-[1152px] px-4 sm:px-6 lg:px-0">
        {/* Context Resolver card */}
        <div className="rounded-[14px] border border-[#E2DDD3] bg-white px-5 py-[18px] shadow-[0_1px_2px_rgba(18,60,76,0.06)]">
          <p className="text-[12px] font-bold uppercase tracking-[0.05em] text-[#5C6670]">
            Context resolver
          </p>

          <div className="mt-3 grid grid-cols-1 gap-x-4 gap-y-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {CONTEXT_FIELDS.map((field) => (
              <div key={field.key} className="flex flex-col gap-1.5">
                <label
                  htmlFor={`context-${field.key}`}
                  className="text-[12px] font-semibold leading-[18.6px] text-[#33383D]"
                >
                  {field.label}
                </label>
                <div className="relative">
                  <select
                    id={`context-${field.key}`}
                    value={contextState[field.key]}
                    onChange={(event) =>
                      setContextState((prev) => ({
                        ...prev,
                        [field.key]: event.target.value,
                      }))
                    }
                    className="h-[38px] w-full appearance-none rounded-[8px] border border-[#D3CCBE] bg-white pl-3 pr-8 text-[13.5px] text-[#1B1B18] focus:border-[#123C4C] focus:outline-none"
                  >
                    {field.options.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  <img
                    src="/images/add-ons/icon-dropdown-chevron.svg"
                    alt=""
                    width={10}
                    height={6}
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"
                  />
                </div>
              </div>
            ))}
          </div>

          <p className="mt-[11px] text-[11px] leading-[17.05px] text-[#5C6670]">
            Eligibility is resolved from registry rules against this context — never inferred from
            company size or plan marketing name.
          </p>
        </div>

        {/* Demonstration catalog switch notice */}
        <div className="mt-[22px] flex items-start gap-3 rounded-[9px] border border-[#ECD9A8] bg-[#F8F1DF] px-4 py-3.5">
          <img
            src="/images/add-ons/icon-demo-warning.svg"
            alt=""
            width={18}
            height={18}
            className="mt-0.5 h-[18px] w-[18px] shrink-0"
          />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-[9px]">
              <button
                type="button"
                role="switch"
                aria-checked={demoEnabled}
                aria-label="Load a demonstration catalog"
                onClick={() => setDemoEnabled((prev) => !prev)}
                className={`relative h-[22px] w-10 shrink-0 rounded-full transition-colors ${
                  demoEnabled ? 'bg-[#123C4C]' : 'bg-[#CFC8BA]'
                }`}
              >
                <span
                  className={`absolute top-0.5 h-[18px] w-[18px] rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,0.25)] transition-transform ${
                    demoEnabled ? 'left-5' : 'left-0.5'
                  }`}
                />
              </button>
              <span
                onClick={() => setDemoEnabled((prev) => !prev)}
                className="cursor-pointer select-none text-[12.5px] font-semibold leading-[19.38px] text-[#33383D]"
              >
                Load a demonstration catalog
              </span>
            </div>

            <p className="mt-1.5 text-[11.5px] leading-[17.83px] text-[#6E4E0D]">
              Off by default: with no approved Add-on Registry connected, this page is an{' '}
              <strong className="font-bold text-[#573D09]">educational shell</strong> and shows no
              cards — never placeholder catalog entries. Turn this on to exercise the finder,
              eligibility states and detail view with{' '}
              <strong className="font-bold text-[#573D09]">illustrative, non-approved records</strong>{' '}
              that show no invented prices.
            </p>
          </div>
        </div>

        {/* Search input */}
        <div className="mt-5">
          <label className="flex w-full items-center gap-2.5 rounded-[9px] border border-[#D3CCBE] bg-white px-[13px] py-[9px] focus-within:border-[#123C4C]">
            <img
              src="/images/add-ons/icon-search-addons.svg"
              alt=""
              width={16}
              height={16}
              className="h-4 w-4 shrink-0"
            />
            <span className="sr-only">Search add-ons</span>
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search add-on name, purpose or ID…"
              className="h-[35px] w-full bg-transparent text-[14px] text-[#1B1B18] placeholder-[#757575] focus:outline-none"
            />
          </label>
        </div>

        {/* Filter rows: Type, Eligibility, Commercial */}
        <div className="mt-4 space-y-3">
          <div className="flex flex-wrap gap-x-10 gap-y-3">
            <div>
              <p className="mb-1.5 text-[10.5px] font-bold uppercase tracking-[0.05em] text-[#5C6670]">
                Type
              </p>
              <div className="flex flex-wrap gap-1.5">
                {TYPE_FILTERS.map((item) => {
                  const active = typeFilter === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setTypeFilter(item)}
                      className={`rounded-full border px-[11px] py-[6px] text-[11.5px] font-semibold transition ${
                        active
                          ? 'border-transparent bg-[#123C4C] text-white'
                          : 'border-[#D3CCBE] bg-white text-[#33383D] hover:border-[#123C4C]/60'
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="mb-1.5 text-[10.5px] font-bold uppercase tracking-[0.05em] text-[#5C6670]">
                Eligibility
              </p>
              <div className="flex flex-wrap gap-1.5">
                {ELIGIBILITY_FILTERS.map((item) => {
                  const active = eligibilityFilter === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setEligibilityFilter(item)}
                      className={`rounded-full border px-[11px] py-[6px] text-[11.5px] font-semibold transition ${
                        active
                          ? 'border-transparent bg-[#123C4C] text-white'
                          : 'border-[#D3CCBE] bg-white text-[#33383D] hover:border-[#123C4C]/60'
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div>
            <p className="mb-1.5 text-[10.5px] font-bold uppercase tracking-[0.05em] text-[#5C6670]">
              Commercial
            </p>
            <div className="flex flex-wrap gap-1.5">
              {COMMERCIAL_FILTERS.map((item) => {
                const active = commercialFilter === item;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setCommercialFilter(item)}
                    className={`rounded-full border px-[11px] py-[6px] text-[11.5px] font-semibold transition ${
                      active
                        ? 'border-transparent bg-[#123C4C] text-white'
                        : 'border-[#D3CCBE] bg-white text-[#33383D] hover:border-[#123C4C]/60'
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Status row */}
        <div className="mt-[18px] flex flex-wrap items-center justify-between gap-2 text-[12.5px] leading-[19.38px] text-[#5C6670]">
          <span>
            {demoEnabled
              ? `Showing ${filteredDemoRecords.length} of ${DEMO_ADDON_RECORDS.length} illustrative records`
              : 'Educational shell'}
          </span>
          <span>
            {demoEnabled
              ? 'Demonstration catalog active · Not an approved registry'
              : 'No approved Add-on Registry connected'}
          </span>
        </div>

        {/* Empty educational shell vs active demo records */}
        {!demoEnabled ? (
          <div className="mt-3.5 rounded-[14px] border border-dashed border-[#D3CCBE] bg-white px-6 py-[38px] text-center sm:px-[30px]">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-[12px] bg-[#F0EDE6]">
              <img
                src="/images/add-ons/icon-empty-catalog.svg"
                alt=""
                width={22}
                height={22}
                className="h-[22px] w-[22px]"
              />
            </div>

            <h2 className="mt-3.5 text-[18px] font-bold leading-[21.6px] tracking-[-0.015em] text-[#1B1B18]">
              No add-on catalog is published yet
            </h2>
            <p className="mx-auto mt-2 max-w-[443px] text-[13.5px] leading-[20.92px] text-[#5C6670]">
              Rather than show placeholder cards, this page stays an educational shell until an
              approved Add-on Registry is connected. You can still compare plans, review features,
              or request a qualified extension.
            </p>

            <div className="mt-[18px] flex flex-wrap items-center justify-center gap-2.5">
              <Link
                href="/compare-plans"
                className="inline-flex items-center justify-center rounded-[8px] border border-transparent bg-[#D23B3B] px-4 py-[9px] text-[13.5px] font-semibold leading-[20.92px] text-white shadow-[0_2px_10px_rgba(210,59,59,0.3)] transition hover:bg-[#b83232]"
              >
                Compare Plans
              </Link>
              <Link
                href="/optional-security"
                className="inline-flex items-center justify-center rounded-[8px] border border-[#D3CCBE] bg-white px-4 py-[9px] text-[13.5px] font-semibold leading-[20.92px] text-[#123C4C] transition hover:bg-[#FAF9F5]"
              >
                Review Features
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-[8px] border border-[#D3CCBE] bg-white px-4 py-[9px] text-[13.5px] font-semibold leading-[20.92px] text-[#123C4C] transition hover:bg-[#FAF9F5]"
              >
                Request a qualified extension
              </Link>
            </div>
          </div>
        ) : filteredDemoRecords.length === 0 ? (
          <div className="mt-3.5 rounded-[14px] border border-dashed border-[#D3CCBE] bg-white px-6 py-9 text-center">
            <p className="text-[14px] font-semibold text-[#1B1B18]">
              No illustrative records match the selected filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setTypeFilter('All');
                setEligibilityFilter('All');
                setCommercialFilter('All');
              }}
              className="mt-3 inline-flex rounded-[8px] border border-[#D3CCBE] bg-white px-3.5 py-1.5 text-[12.5px] font-semibold text-[#123C4C] hover:bg-[#FAF9F5]"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="mt-3.5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredDemoRecords.map((record: DemoAddonRecord) => {
              const eligibility = resolveDemoEligibility(record, contextState);
              const badgeStyle = ELIGIBILITY_BADGE_MAP[eligibility];
              const isExpanded = expandedId === record.id;

              return (
                <article
                  key={record.id}
                  className="flex flex-col rounded-[12px] border border-[#E2DDD3] bg-white p-5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.04em] text-[#5C6670]">
                      {record.id} · DEMO ONLY
                    </span>
                    <span
                      className="inline-flex rounded-[5px] px-2 py-0.5 text-[10px] font-bold"
                      style={{ backgroundColor: badgeStyle.bg, color: badgeStyle.text }}
                    >
                      {eligibility}
                    </span>
                  </div>

                  <h3 className="mt-2 text-[16px] font-bold leading-[1.25] text-[#1B1B18]">
                    {record.name}
                  </h3>
                  <p className="mt-1.5 flex-1 text-[12.5px] leading-[19.38px] text-[#5C6670]">
                    {record.purpose}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1.5 text-[11px] font-semibold text-[#33383D]">
                    <span className="rounded-md bg-[#F0EDE6] px-2 py-0.5">{record.type}</span>
                    <span className="rounded-md bg-[#F0EDE6] px-2 py-0.5">
                      {record.commercial} (no price shown)
                    </span>
                  </div>

                  {isExpanded && (
                    <dl className="mt-4 space-y-2 border-t border-[#E2DDD3] pt-3 text-[11.5px] leading-[17.5px]">
                      <div>
                        <dt className="font-bold text-[#33383D]">Prerequisite</dt>
                        <dd className="text-[#5C6670]">{record.prerequisite}</dd>
                      </div>
                      <div>
                        <dt className="font-bold text-[#33383D]">Permissions</dt>
                        <dd className="text-[#5C6670]">{record.permissionImpact}</dd>
                      </div>
                      <div>
                        <dt className="font-bold text-[#33383D]">Data impact</dt>
                        <dd className="text-[#5C6670]">{record.dataImpact}</dd>
                      </div>
                      <div>
                        <dt className="font-bold text-[#33383D]">AI &amp; deployment</dt>
                        <dd className="text-[#5C6670]">
                          {record.aiNote} {record.deploymentRequirement}
                        </dd>
                      </div>
                    </dl>
                  )}

                  <div className="mt-4 flex items-center justify-between border-t border-[#F0EDE6] pt-3">
                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? null : record.id)}
                      className="text-[12px] font-bold text-[#123C4C] hover:underline"
                    >
                      {isExpanded ? 'Hide dependency detail' : 'Inspect dependency detail →'}
                    </button>
                    <Link
                      href="/contact"
                      className="text-[12px] font-bold text-[#D23B3B] hover:underline"
                    >
                      Request review
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
