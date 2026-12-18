"use client";

import React, { useState } from "react";
import { EMPTY_BRIEF, type BriefState, type Persona } from "./data";
import { HeroSection } from "./HeroSection";
import { RequirementsBriefSection } from "./RequirementsBriefSection";
import { DiscussSection } from "./DiscussSection";

interface GovernmentRegulatedClientProps {
  /** Server-rendered sections between the hero and the brief. */
  afterHeroSlot: React.ReactNode;
  /** Server-rendered sections between the brief and the inquiry form. */
  afterBriefSlot: React.ReactNode;
}

/**
 * Holds the session-only state shared by the hero (persona), the requirements brief,
 * and the inquiry form (which can attach the brief). Nothing is persisted.
 */
export function GovernmentRegulatedClient({ afterHeroSlot, afterBriefSlot }: GovernmentRegulatedClientProps) {
  const [persona, setPersona] = useState<Persona>("Government body");
  const [brief, setBrief] = useState<BriefState>(EMPTY_BRIEF);

  return (
    <>
      <HeroSection persona={persona} onPersonaChange={setPersona} />
      {afterHeroSlot}
      <RequirementsBriefSection brief={brief} onChange={setBrief} />
      {afterBriefSlot}
      <DiscussSection persona={persona} brief={brief} />
    </>
  );
}
