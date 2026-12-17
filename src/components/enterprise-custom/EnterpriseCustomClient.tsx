"use client";

import React, { useState } from "react";
import EnterpriseCustomHero from "./EnterpriseCustomHero";
import ScopeBriefSection from "./ScopeBriefSection";
import DiscussRequirementsSection from "./DiscussRequirementsSection";
import {
  DEFAULT_SCOPE_BRIEF,
  type BuyerIdentity,
  type ScopeBriefState,
} from "./data";

interface EnterpriseCustomClientProps {
  fitAndEvaluateSlot: React.ReactNode;
  middleGovernanceSlot: React.ReactNode;
}

export default function EnterpriseCustomClient({
  fitAndEvaluateSlot,
  middleGovernanceSlot,
}: EnterpriseCustomClientProps) {
  const [buyerIdentity, setBuyerIdentity] =
    useState<BuyerIdentity>("New buyer");
  const [scopeBrief, setScopeBrief] =
    useState<ScopeBriefState>(DEFAULT_SCOPE_BRIEF);
  const [attachBrief, setAttachBrief] = useState<boolean>(false);

  const handleCarryToInquiry = () => {
    setAttachBrief(true);
    const el = document.getElementById("discuss-requirements");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      {/* 1. Hero Section */}
      <EnterpriseCustomHero
        buyerIdentity={buyerIdentity}
        onSelectIdentity={setBuyerIdentity}
      />

      {/* 2–3. Fit Check & Evaluate Your Program */}
      {fitAndEvaluateSlot}

      {/* 4. Non-binding Scope Brief Wizard */}
      <ScopeBriefSection
        brief={scopeBrief}
        onChange={setScopeBrief}
        onCarryToInquiry={handleCarryToInquiry}
      />

      {/* 5–10. Architecture, Decision Rights, Commercial Model, Trust, Lifecycle, Existing Customers */}
      {middleGovernanceSlot}

      {/* 11. Discuss Enterprise Requirements Inquiry Form */}
      <DiscussRequirementsSection
        buyerIdentity={buyerIdentity}
        scopeBrief={scopeBrief}
        attachBrief={attachBrief}
        onToggleAttachBrief={setAttachBrief}
      />
    </>
  );
}
