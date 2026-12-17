"use client";

import React, { useState } from "react";
import ContextResolverSection from "./ContextResolverSection";
import AddonFinderSection from "./AddonFinderSection";
import CompatibilityCheckerSection from "./CompatibilityCheckerSection";
import {
  CATALOG_EXTENSIONS,
  DEFAULT_CONTEXT,
  type PlanOption,
  type ResolverContext,
} from "./data";

interface OptionalSecurityClientProps {
  objectTypesSlot: React.ReactNode;
}

export default function OptionalSecurityClient({
  objectTypesSlot,
}: OptionalSecurityClientProps) {
  const [context, setContext] = useState<ResolverContext>(DEFAULT_CONTEXT);
  const [selectedExtensionId, setSelectedExtensionId] = useState<string>(
    CATALOG_EXTENSIONS[0]!.id
  );

  const handlePlanChange = (plan: PlanOption) => {
    setContext((prev) => ({ ...prev, plan }));
  };

  const handleInspectCompatibility = (extensionId: string) => {
    setSelectedExtensionId(extensionId);
    const el = document.getElementById("compatibility-checker");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      {/* 2. Context Resolver Section */}
      <ContextResolverSection context={context} onChange={setContext} />

      {/* 3. What Counts as an Add-on Section */}
      {objectTypesSlot}

      {/* 4. Add-on Finder Section */}
      <AddonFinderSection
        selectedPlan={context.plan}
        onInspectCompatibility={handleInspectCompatibility}
      />

      {/* 5. Compatibility & Dependencies Section */}
      <CompatibilityCheckerSection
        selectedExtensionId={selectedExtensionId}
        selectedPlan={context.plan}
        onExtensionChange={setSelectedExtensionId}
        onPlanChange={handlePlanChange}
      />
    </>
  );
}
