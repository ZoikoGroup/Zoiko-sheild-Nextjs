import React from "react";

export default function CostsCtaSection() {
  return (
    <section className="w-full bg-[#F0EDE6] py-10">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6">
        <div
          className="rounded-[14px] px-6 py-10 text-center sm:px-[42px]"
          style={{
            background:
              "linear-gradient(140deg, rgba(18, 60, 76, 1) 0%, rgba(13, 45, 58, 1) 100%)",
          }}
        >
          <h2 className="font-sans text-[24px] font-extrabold leading-[32.4px] tracking-[-0.015em] text-white sm:text-[27px]">
            Scoped it out? Let&rsquo;s make it real.
          </h2>

          <p className="mx-auto max-w-[511px] pt-2.5 font-sans text-[15px] font-normal leading-[23.25px] text-[#CFE0E6]">
            Bring your scope to a specialist for a binding quote — or keep
            refining privately. Either way, no figure here is a commitment until
            it&rsquo;s confirmed.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-[13px] pt-[22px]">
            <a
              href="#request-quote"
              className="inline-flex items-center justify-center rounded-[10px] border border-transparent bg-[#D23B3B] px-6 py-[13px] font-sans text-[15px] font-semibold text-white shadow-[0_8px_20px_rgba(210,59,59,0.22)] transition-colors hover:bg-[#B83030]"
            >
              Request an Authoritative Quote
            </a>
            <a
              href="#estimate-builder"
              className="inline-flex items-center justify-center rounded-[10px] border border-white/30 bg-transparent px-6 py-[13px] font-sans text-[15px] font-semibold text-white transition-colors hover:bg-white/10"
            >
              Keep estimating
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
