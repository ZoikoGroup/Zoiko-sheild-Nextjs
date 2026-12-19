import React from "react";
import { COST_DRIVERS } from "./data";
import { Container, SectionHeading } from "./shared";

export function CostDriversSection() {
  return (
    <section aria-labelledby="ce-drivers-title" className="bg-zoiko-beige py-16 sm:py-20">
      <Container>
        <SectionHeading
          id="ce-drivers-title"
          eyebrow="Cost Drivers"
          title="What shapes a Zoiko Shield cost"
          intro="These are the factors a commercial review prices from approved records — the estimator reflects them, and a smaller or unchanged scope is always valid."
        />
        <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {COST_DRIVERS.map((d) => (
            <li key={d.title} className="rounded-xl border border-[#E3DCC9] bg-white p-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#C8382F]">{d.tag}</p>
              <h3 className="mt-2 text-[17px] font-bold text-[#1B1B19]">{d.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#56554F]">{d.body}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
