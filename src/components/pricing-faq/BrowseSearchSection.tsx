"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { ArrowRight, CircleAlert, Minus, Plus, Search } from "lucide-react";
import {
  ALL_ICON,
  AUDIENCE_LABEL,
  CATEGORIES,
  FAQ_ITEMS,
  STATE_LABEL,
  type Audience,
  type CategoryId,
  type ContentState,
  type FaqItem,
} from "./data";
import type { FaqContext } from "./AudienceContextSection";
import { Container, SectionHeader, StateBadge } from "./shared";

export interface BrowseFilters {
  query: string;
  category: CategoryId | "all";
  audience: Audience | "all";
  state: ContentState | "all";
}

interface Props {
  filters: BrowseFilters;
  onFiltersChange: (next: BrowseFilters) => void;
  openIds: Set<string>;
  onToggle: (id: string) => void;
  context: FaqContext;
}

const CATEGORY_LABEL = Object.fromEntries(CATEGORIES.map((c) => [c.id, c.label])) as Record<CategoryId, string>;

/**
 * Score an item against the query. Every word must match somewhere; matches in the
 * question rank above synonyms, category and answer text, so exact questions come first.
 */
function score(item: FaqItem, query: string): number {
  const q = query.toLowerCase().trim();
  if (!q) return 1;
  const question = item.question.toLowerCase();
  const synonyms = item.synonyms.join(" ").toLowerCase();
  const category = CATEGORY_LABEL[item.category].toLowerCase();
  const answer = item.answer.toLowerCase();

  let total = 0;
  if (question.includes(q)) total += 200;
  if (item.id.toLowerCase() === q) total += 300;

  for (const word of q.split(/\s+/)) {
    let best = 0;
    if (question.includes(word)) best = 40;
    else if (synonyms.includes(word)) best = 25;
    else if (category.includes(word)) best = 15;
    else if (answer.includes(word)) best = 8;
    else if (item.id.toLowerCase().includes(word)) best = 8;
    if (best === 0) return 0;
    total += best;
  }
  return total;
}

function ContextNotice({ item, context }: { item: FaqItem; context: FaqContext }) {
  let text: string | null = null;
  if (item.state === "restricted") {
    text =
      context.buyerType === "existing"
        ? "Customer-specific: your signed agreement governs. Your account team is the fastest, authenticated route."
        : "Customer-specific: terms are set in each customer's signed agreement and aren't published here.";
  } else if (item.state === "conditional") {
    text =
      context.market === "unlisted"
        ? "Your market isn't confirmed for public commercial specifics — request a quote for an authoritative answer."
        : `Conditional (${item.scope.toLowerCase()}): confirm what applies to you in your issued quote.`;
  } else if (item.state === "under-review") {
    text = "This answer is under review. Commercial specifics are withheld until review completes.";
  }
  if (!text) return null;
  return (
    <p className="mt-3 flex items-start gap-2 rounded-lg bg-[#F0ECE5] px-3 py-2 text-xs leading-relaxed text-[#4B5157]">
      <CircleAlert aria-hidden="true" className="mt-px h-3.5 w-3.5 shrink-0 text-[#2F6FA8]" />
      {text}
    </p>
  );
}

const ACCENT: Record<ContentState, string> = {
  current: "border-[#E4DED3]",
  conditional: "border-[#BFD5EA] border-l-[3px] border-l-[#2F6FA8]",
  restricted: "border-[#DCDCDC] border-l-[3px] border-l-[#9AA1A6]",
  "under-review": "border-[#F0DDB8] border-l-[3px] border-l-[#B7791F]",
};

function FaqRow({
  item,
  open,
  onToggle,
  context,
}: {
  item: FaqItem;
  open: boolean;
  onToggle: () => void;
  context: FaqContext;
}) {
  const panelId = `faq-panel-${item.id}`;
  const buttonId = `faq-button-${item.id}`;
  return (
    <li id={`faq-${item.id}`} className={`scroll-mt-28 rounded-lg border bg-white ${ACCENT[item.state]}`}>
      <h4>
        <button
          id={buttonId}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex w-full items-center gap-3 px-4 py-3.5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D63A3A] rounded-lg"
        >
          <span className="shrink-0 rounded bg-[#F0EEEA] px-1.5 py-0.5 font-mono text-[10px] font-semibold tracking-wide text-[#646B70]">
            {item.id}
          </span>
          <span className="flex-1 text-[15px] font-medium text-[#14191E]">{item.question}</span>
          <StateBadge state={item.state} />
          {open ? (
            <Minus aria-hidden="true" className="h-4 w-4 shrink-0 text-[#D63A3A]" />
          ) : (
            <Plus aria-hidden="true" className="h-4 w-4 shrink-0 text-[#D63A3A]" />
          )}
        </button>
      </h4>
      {open && (
        <div id={panelId} role="region" aria-labelledby={buttonId} className="border-t border-[#EFEAE2] px-4 pb-4 pt-3">
          <p className="text-sm leading-relaxed text-[#3D4349]">{item.answer}</p>
          <ContextNotice item={item} context={context} />
          <dl className="mt-3 grid grid-cols-2 gap-x-6 gap-y-1.5 text-[11px] sm:grid-cols-4">
            {[
              ["Owner", item.owner],
              ["Authority", item.authority],
              ["Scope", item.scope],
              ["Last reviewed", item.lastReviewed],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="font-semibold uppercase tracking-wide text-[#8A9096]">{k}</dt>
                <dd className="text-[#3D4349]">{v}</dd>
              </div>
            ))}
          </dl>
          {item.link && (
            <Link
              href={item.link.href}
              className="group mt-3 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#D63A3A] hover:text-[#B92F2F]"
            >
              {item.link.label}
              <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          )}
        </div>
      )}
    </li>
  );
}

function Pill({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`rounded-full border px-3 py-1 text-xs font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D63A3A] ${
        active
          ? "border-[#123B4A] bg-[#123B4A] text-white"
          : "border-[#DAD4CA] bg-white text-[#14191E] hover:border-[#123B4A]/50"
      }`}
    >
      {children}
    </button>
  );
}

const AUDIENCES: (Audience | "all")[] = ["all", "prospective", "existing", "regulated"];
const STATES: (ContentState | "all")[] = ["all", "current", "conditional", "restricted", "under-review"];

export default function BrowseSearchSection({ filters, onFiltersChange, openIds, onToggle, context }: Props) {
  const set = <K extends keyof BrowseFilters>(key: K, value: BrowseFilters[K]) =>
    onFiltersChange({ ...filters, [key]: value });

  const counts = useMemo(() => {
    const map = new Map<CategoryId, number>();
    for (const item of FAQ_ITEMS) map.set(item.category, (map.get(item.category) ?? 0) + 1);
    return map;
  }, []);

  const results = useMemo(() => {
    return FAQ_ITEMS.map((item) => ({ item, s: score(item, filters.query) }))
      .filter(
        ({ item, s }) =>
          s > 0 &&
          (filters.category === "all" || item.category === filters.category) &&
          (filters.audience === "all" || item.audiences.includes(filters.audience)) &&
          (filters.state === "all" || item.state === filters.state),
      )
      .sort((a, b) => b.s - a.s)
      .map(({ item }) => item);
  }, [filters]);

  const searching = filters.query.trim().length > 0;
  const groups = CATEGORIES.map((c) => ({ category: c, items: results.filter((i) => i.category === c.id) })).filter(
    (g) => g.items.length > 0,
  );

  const categoryCards = [
    { id: "all" as const, label: "All questions", icon: ALL_ICON, color: "", count: FAQ_ITEMS.length },
    ...CATEGORIES.map((c) => ({ ...c, count: counts.get(c.id) ?? 0 })),
  ];

  return (
    <section id="browse" aria-labelledby="browse-title" className="scroll-mt-20 bg-[#F7F5F0] py-14 sm:py-16">
      <Container>
        <SectionHeader
          id="browse-title"
          eyebrow="Browse & search"
          title="Find an answer"
          intro="Jump to a category or search by keyword. Results rank exact questions first — never by sales bias."
        />

        {/* Category cards */}
        <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {categoryCards.map((c) => {
            const active = filters.category === c.id;
            const Icon = c.icon;
            return (
              <li key={c.id}>
                <button
                  type="button"
                  aria-pressed={active}
                  onClick={() => set("category", c.id)}
                  className={`flex w-full items-center gap-3 rounded-lg border px-4 py-3.5 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D63A3A] ${
                    active
                      ? "border-[#123B4A] bg-[#123B4A] text-white"
                      : "border-[#E4DED3] bg-white text-[#14191E] hover:border-[#123B4A]/40"
                  }`}
                >
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-md ${
                      active ? "bg-white/10 text-white/80" : `bg-[#F3EFE8] ${c.color}`
                    }`}
                  >
                    <Icon aria-hidden="true" className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="block text-[13px] font-bold">{c.label}</span>
                    <span className={`block text-[11px] ${active ? "text-white/70" : "text-[#7A8085]"}`}>
                      {c.count} answers
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        {/* Search */}
        <div className="relative mt-6">
          <Search aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#646B70]" />
          <label htmlFor="faq-search" className="sr-only">
            Search questions
          </label>
          <input
            id="faq-search"
            type="search"
            value={filters.query}
            onChange={(e) => set("query", e.target.value)}
            placeholder="Search questions, synonyms or category..."
            className="w-full rounded-lg border border-[#E4DED3] bg-white py-3.5 pl-11 pr-4 text-sm text-[#14191E] placeholder:text-[#7A8085] focus:outline-none focus:ring-2 focus:ring-[#D63A3A]/30 focus:border-[#D63A3A]"
          />
        </div>

        {/* Filters */}
        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-3">
          <fieldset>
            <legend className="mb-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#646B70]">Audience</legend>
            <div className="flex flex-wrap gap-1.5">
              {AUDIENCES.map((a) => (
                <Pill key={a} active={filters.audience === a} onClick={() => set("audience", a)}>
                  {a === "all" ? "All" : AUDIENCE_LABEL[a]}
                </Pill>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="mb-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#646B70]">
              Content state
            </legend>
            <div className="flex flex-wrap gap-1.5">
              {STATES.map((s) => (
                <Pill key={s} active={filters.state === s} onClick={() => set("state", s)}>
                  {s === "all" ? "All" : STATE_LABEL[s]}
                </Pill>
              ))}
            </div>
          </fieldset>
        </div>

        <p role="status" aria-live="polite" className="mt-5 text-xs text-[#646B70]">
          {results.length} {results.length === 1 ? "answer" : "answers"}
          {searching && <> for “{filters.query.trim()}”</>}
        </p>

        {/* Results */}
        {results.length === 0 ? (
          <div className="mt-4 rounded-lg border border-dashed border-[#DAD4CA] p-8 text-center">
            <p className="text-sm font-semibold text-[#14191E]">No reviewed answer matches yet.</p>
            <p className="mt-1 text-[13px] text-[#646B70]">
              Try a different word, clear a filter, or{" "}
              <a href="#ask-a-question" className="font-semibold text-[#D63A3A] underline underline-offset-2">
                ask for a precise answer
              </a>
              .
            </p>
          </div>
        ) : searching ? (
          <ul className="mt-3 space-y-2.5">
            {results.map((item) => (
              <FaqRow
                key={item.id}
                item={item}
                open={openIds.has(item.id)}
                onToggle={() => onToggle(item.id)}
                context={context}
              />
            ))}
          </ul>
        ) : (
          <div className="mt-3 space-y-8">
            {groups.map(({ category, items }) => {
              const Icon = category.icon;
              return (
                <div key={category.id}>
                  <h3 className="mb-3 flex items-center gap-2 text-[15px] font-bold text-[#14191E]">
                    <Icon aria-hidden="true" className={`h-4 w-4 ${category.color}`} />
                    {category.label}
                    <span className="text-xs font-semibold text-[#7A8085]">· {items.length}</span>
                  </h3>
                  <ul className="space-y-2.5">
                    {items.map((item) => (
                      <FaqRow
                        key={item.id}
                        item={item}
                        open={openIds.has(item.id)}
                        onToggle={() => onToggle(item.id)}
                        context={context}
                      />
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        )}
      </Container>
    </section>
  );
}
