"use client";

import React, { useState } from "react";
import ScopeBriefSection from "./ScopeBriefSection";
import DiscussRequirementsSection from "./DiscussRequirementsSection";
import { DEFAULT_SCOPE_BRIEF, type ScopeBrief } from "./data";

interface QualifiedScopingClientProps {
  /** Server-rendered sections placed between the scope brief and the inquiry form. */
  children: React.ReactNode;
}

/** Holds the session-only scope brief so the inquiry form can optionally attach its summary. */
export default function QualifiedScopingClient({ children }: QualifiedScopingClientProps) {
  const [brief, setBrief] = useState<ScopeBrief>(DEFAULT_SCOPE_BRIEF);

  return (
    <>
      <ScopeBriefSection brief={brief} onChange={setBrief} />
      {children}
      <DiscussRequirementsSection brief={brief} />
    </>
  );
}
