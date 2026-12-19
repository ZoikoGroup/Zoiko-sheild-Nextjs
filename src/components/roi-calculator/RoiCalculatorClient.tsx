"use client";

import React, { useMemo, useState } from "react";
import type { Persona } from "./data";
import { ILLUSTRATIVE_INPUT, computeRoi, summarize, type NumericKey, type RoiInput } from "./roi";
import { HeroSection } from "./HeroSection";
import { CalculatorSection } from "./CalculatorSection";
import { SensitivitySection } from "./SensitivitySection";
import { BreakEvenSection } from "./BreakEvenSection";
import { DiscussSection } from "./DiscussSection";

interface RoiCalculatorClientProps {
  /** Server-rendered section between the hero and the calculator. */
  afterHeroSlot?: React.ReactNode;
  /** Server-rendered section between the break-even chart and the inquiry form. */
  beforeDiscussSlot?: React.ReactNode;
}

/** Holds the session-only scenario (nothing is persisted) shared by calculator, sensitivity, chart and inquiry. */
export function RoiCalculatorClient({ afterHeroSlot, beforeDiscussSlot }: RoiCalculatorClientProps) {
  const [persona, setPersona] = useState<Persona>("New buyer");
  const [input, setInput] = useState<RoiInput>(ILLUSTRATIVE_INPUT);
  const [edited, setEdited] = useState<ReadonlySet<NumericKey>>(() => new Set());

  const result = useMemo(() => computeRoi(input), [input]);

  const handleChange = (next: RoiInput, key?: NumericKey) => {
    setInput(next);
    if (key && !edited.has(key)) setEdited(new Set(edited).add(key));
  };

  const handleReset = () => {
    setInput(ILLUSTRATIVE_INPUT);
    setEdited(new Set());
  };

  return (
    <>
      <HeroSection persona={persona} onPersonaChange={setPersona} />
      {afterHeroSlot}
      <CalculatorSection input={input} result={result} edited={edited} onChange={handleChange} onReset={handleReset} />
      <SensitivitySection input={input} />
      <BreakEvenSection result={result} currency={input.currency} />
      {beforeDiscussSlot}
      <DiscussSection persona={persona} scenarioSummary={summarize(input, result)} />
    </>
  );
}
