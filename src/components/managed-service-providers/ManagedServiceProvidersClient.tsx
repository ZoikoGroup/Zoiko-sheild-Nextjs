"use client";

import React, { useState } from "react";
import { EMPTY_BRIEF, type BriefState, type Persona } from "./data";
import { HeroSection } from "./HeroSection";
import { ScopeBriefSection } from "./ScopeBriefSection";
import { DiscussSection } from "./DiscussSection";

interface ManagedServiceProvidersClientProps {
  /** Server-rendered sections between the hero and the scope brief. */
  afterHeroSlot: React.ReactNode;
  /** Server-rendered sections between the scope brief and the inquiry form. */
  afterBriefSlot: React.ReactNode;
}

/**
 * Holds the session-only state shared by the hero (persona), the scope brief,
 * and the inquiry form (which can attach the brief). Nothing is persisted.
 */
export function ManagedServiceProvidersClient({ afterHeroSlot, afterBriefSlot }: ManagedServiceProvidersClientProps) {
  const [persona, setPersona] = useState<Persona>("MSP");
  const [brief, setBrief] = useState<BriefState>(EMPTY_BRIEF);

  return (
    <>
      <HeroSection persona={persona} onPersonaChange={setPersona} />
      {afterHeroSlot}
      <ScopeBriefSection brief={brief} onChange={setBrief} />
      {afterBriefSlot}
      <DiscussSection persona={persona} brief={brief} />
    </>
  );
}
