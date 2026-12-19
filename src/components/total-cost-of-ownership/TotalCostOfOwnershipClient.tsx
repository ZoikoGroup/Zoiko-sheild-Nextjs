"use client";

import React, { useMemo, useState } from "react";
import type { Persona } from "./data";
import { ILLUSTRATIVE_INPUT, computeTco, summarize, type TcoInput } from "./tco";
import { HeroSection } from "./HeroSection";
import { CalculatorSection } from "./CalculatorSection";
import { SensitivitySection } from "./SensitivitySection";
import { DiscussSection } from "./DiscussSection";

interface TotalCostOfOwnershipClientProps {
  /** Server-rendered section between the hero and the calculator. */
  afterHeroSlot?: React.ReactNode;
  /** Server-rendered sections between the sensitivity table and the inquiry form. */
  beforeDiscussSlot?: React.ReactNode;
}

/** Holds the session-only model (nothing is persisted) shared by calculator, sensitivity and inquiry. */
export function TotalCostOfOwnershipClient({ afterHeroSlot, beforeDiscussSlot }: TotalCostOfOwnershipClientProps) {
  const [persona, setPersona] = useState<Persona>("New buyer");
  const [input, setInput] = useState<TcoInput>(ILLUSTRATIVE_INPUT);
  const [edited, setEdited] = useState(false);

  const result = useMemo(() => computeTco(input), [input]);

  const handleChange = (next: TcoInput) => {
    setInput(next);
    setEdited(true);
  };

  const handleReset = () => {
    setInput(ILLUSTRATIVE_INPUT);
    setEdited(false);
  };

  return (
    <>
      <HeroSection persona={persona} onPersonaChange={setPersona} />
      {afterHeroSlot}
      <CalculatorSection input={input} result={result} edited={edited} onChange={handleChange} onReset={handleReset} />
      <SensitivitySection input={input} />
      {beforeDiscussSlot}
      <DiscussSection persona={persona} modelSummary={summarize(input, result)} />
    </>
  );
}
