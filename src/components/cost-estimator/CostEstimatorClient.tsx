"use client";

import React, { useState } from "react";
import { type Persona } from "./data";
import { DEFAULT_INPUT, computeEstimate, summarize, type EstimateInput } from "./estimate";
import { HeroSection } from "./HeroSection";
import { EstimatorSection } from "./EstimatorSection";
import { CompareSection } from "./CompareSection";
import { QuoteRequestSection } from "./QuoteRequestSection";

interface CostEstimatorClientProps {
  /** Server-rendered sections between the scenario comparison and the quote form. */
  middleSlot: React.ReactNode;
}

/**
 * Holds the session-only estimate shared by the estimator, the scenario comparison
 * and the quote form (which attaches the summary only on consent). Nothing is persisted.
 */
export function CostEstimatorClient({ middleSlot }: CostEstimatorClientProps) {
  const [persona, setPersona] = useState<Persona>("New buyer");
  const [input, setInput] = useState<EstimateInput>(DEFAULT_INPUT);
  const estimate = computeEstimate(input);

  return (
    <>
      <HeroSection persona={persona} onPersonaChange={setPersona} />
      <EstimatorSection input={input} estimate={estimate} onChange={setInput} />
      <CompareSection a={input} estA={estimate} />
      {middleSlot}
      <QuoteRequestSection persona={persona} scopeSummary={summarize(input, estimate)} />
    </>
  );
}
