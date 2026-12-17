"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { scrollToId, useComparePlans } from "./ComparePlansContext";
import { Container, SectionHeading, focusRing } from "./shared";

const BUYERS = [
  {
    buyer: "smb",
    title: "SMB & Growth",
    body: "Simpler approved starting paths, operational ownership, and a clear expansion route.",
  },
  {
    buyer: "mid-market",
    title: "Mid-Market",
    body: "Scale, integrations, governance, and the support transition points as complexity grows.",
  },
  {
    buyer: "enterprise",
    title: "Enterprise",
    body: "Qualified deployment, governance, procurement, and custom scope.",
  },
  {
    buyer: "msp",
    title: "Managed Service Providers",
    body: "Multi-customer / partner eligibility, delegation, and a dedicated MSP route.",
  },
  {
    buyer: "government",
    title: "Government & Regulated",
    body: "Qualification, control / evidence, deployment and procurement constraints — no blanket eligibility claim.",
  },
  {
    buyer: null,
    title: "Existing Customers",
    body: "Accurate expansion and add-on options against your current contract — not an upgrade-only funnel.",
  },
];

export function BuyerGuidanceSection() {
  const { setContextField } = useComparePlans();

  return (
    <section aria-labelledby="buyer-guidance-title" className="bg-[#F5F1EA] py-16 sm:py-20">
      <Container>
        <SectionHeading
          id="buyer-guidance-title"
          eyebrow="Buyer-type guidance"
          title="Guidance that fits how you buy"
          intro="Buyer fit is contextual. The page guides routes without shaming lower-cost plans or framing Enterprise as the only serious option."
        />
        <ul className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {BUYERS.map((b) => (
            <li key={b.title} className="flex flex-col rounded-2xl border border-[#E6E1D6] bg-white p-6">
              <h3 className="text-lg font-bold text-[#1B1B19]">{b.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-[#56554F]">{b.body}</p>
              <button
                type="button"
                onClick={() => {
                  if (b.buyer) setContextField("buyer", b.buyer);
                  else setContextField("existing", "yes");
                  scrollToId("commercial-context");
                }}
                className={`group mt-4 inline-flex w-fit items-center gap-1.5 rounded text-sm font-semibold text-[#C8382F] hover:text-[#9A2620] ${focusRing}`}
              >
                {b.buyer ? "Choose buyer path" : "View account route"}
                <span className="sr-only">: {b.title}</span>
                <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </button>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
