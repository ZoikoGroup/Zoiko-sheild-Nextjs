"use client";

import React, { useCallback, useEffect, useState } from "react";
import PricingFaqHero from "./PricingFaqHero";
import QuickAnswersSection from "./QuickAnswersSection";
import AudienceContextSection, { type FaqContext } from "./AudienceContextSection";
import BrowseSearchSection, { type BrowseFilters } from "./BrowseSearchSection";

const INITIAL_FILTERS: BrowseFilters = { query: "", category: "all", audience: "all", state: "all" };

/**
 * The interactive top half of the Pricing FAQ page. Hero search, quick answers and
 * buyer context all drive the single browse list, so their state lives here.
 */
export default function PricingFaqExplorer() {
  const [filters, setFilters] = useState<BrowseFilters>(INITIAL_FILTERS);
  const [openIds, setOpenIds] = useState<Set<string>>(new Set());
  const [context, setContext] = useState<FaqContext>({
    buyerType: "prospective",
    market: "supported",
    currency: "USD — $",
  });
  /** Element to scroll to once the list has re-rendered with the new filters. */
  const [scrollTarget, setScrollTarget] = useState<string | null>(null);

  useEffect(() => {
    if (!scrollTarget) return;
    document.getElementById(scrollTarget)?.scrollIntoView({ behavior: "smooth", block: "start" });
    setScrollTarget(null);
  }, [scrollTarget]);

  const toggle = useCallback((id: string) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const handleHeroSearch = (query: string) => {
    setFilters({ ...INITIAL_FILTERS, query });
    setScrollTarget("browse");
  };

  const handleOpen = (id: string) => {
    // Clear filters so the answer is guaranteed to be in the list, then open and scroll to it.
    setFilters(INITIAL_FILTERS);
    setOpenIds((prev) => new Set(prev).add(id));
    setScrollTarget(`faq-${id}`);
  };

  const handleContextChange = (next: FaqContext) => {
    if (next.buyerType !== context.buyerType) {
      setFilters((f) => ({ ...f, audience: next.buyerType === "prospective" ? "all" : next.buyerType }));
    }
    setContext(next);
  };

  return (
    <>
      <PricingFaqHero onSearch={handleHeroSearch} />
      <QuickAnswersSection onOpen={handleOpen} />
      <AudienceContextSection value={context} onChange={handleContextChange} />
      <BrowseSearchSection
        filters={filters}
        onFiltersChange={setFilters}
        openIds={openIds}
        onToggle={toggle}
        context={context}
      />
    </>
  );
}
