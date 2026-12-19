"use client";

import React, { useState } from "react";
import { EMPTY_BRIEF, type BriefState, type Persona } from "./data";
import { HeroSection } from "./HeroSection";
import { GrowthBriefSection } from "./GrowthBriefSection";
import { DiscussSection } from "./DiscussSection";

interface MidMarketClientProps {
  /** Server-rendered sections between the hero and the growth brief. */
  afterHeroSlot: React.ReactNode;
  /** Server-rendered sections between the growth brief and the inquiry form. */
  afterBriefSlot: React.ReactNode;
}

/**
 * Holds the session-only state shared by the hero (persona), the growth brief,
 * and the inquiry form (which can attach the brief). Nothing is persisted.
 */
export function MidMarketClient({ afterHeroSlot, afterBriefSlot }: MidMarketClientProps) {
  const [persona, setPersona] = useState<Persona>("New buyer");
  const [brief, setBrief] = useState<BriefState>(EMPTY_BRIEF);

  return (
    <>
      <HeroSection persona={persona} onPersonaChange={setPersona} />
      {afterHeroSlot}
      <GrowthBriefSection brief={brief} onChange={setBrief} />
      {afterBriefSlot}
      <DiscussSection persona={persona} brief={brief} />
    </>
  );
}
