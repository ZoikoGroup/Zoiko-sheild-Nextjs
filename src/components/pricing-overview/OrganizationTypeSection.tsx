import React from "react";
import { BarChart3, Briefcase, Globe, Landmark, Star } from "lucide-react";
import { ArrowLink, Container, SectionHeading } from "./shared";

const orgTypes = [
  {
    icon: Star,
    title: "SMB & Growth",
    body: "Start with essential security and assurance, with a clear expansion path and no enterprise overhead.",
    link: { label: "Explore SMB & Growth", href: "/pricing/smb-growth" },
  },
  {
    icon: BarChart3,
    title: "Mid-Market",
    body: "Scale capabilities, integrations, governance, and evidence as teams and obligations grow.",
    link: { label: "Explore Mid-Market", href: "/pricing/mid-market" },
  },
  {
    icon: Briefcase,
    title: "Enterprise",
    body: "Advanced scale, governance, procurement, integrations, and service requirements.",
    link: { label: "Explore Enterprise", href: "/pricing/enterprise" },
  },
  {
    icon: Globe,
    title: "Managed Service Providers",
    body: "Operate across multiple customers and tenants, with partner-specific commercial and operational needs.",
    link: { label: "Explore MSP", href: "/pricing/managed-service-providers" },
  },
  {
    icon: Landmark,
    title: "Government & Regulated",
    body: "Mission, procurement, assurance, residency, accessibility, and compliance constraints.",
    link: { label: "Explore Gov & Regulated", href: "/pricing/government-regulated" },
  },
];

export function OrganizationTypeSection() {
  return (
    <section aria-labelledby="org-type-title" className="bg-[#EFE7DD] py-20 lg:py-24">
      <Container>
        <SectionHeading
          id="org-type-title"
          index="08"
          label="Choose by organization type"
          title="Find the path built for your organization"
          intro="These are buyer-fit routes, not commercial SKUs. They help you find the right guidance — your plan is still chosen from the registry."
        />

        <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {orgTypes.map(({ icon: Icon, title, body, link }) => (
            <li
              key={title}
              className="flex flex-col rounded-xl border border-[#EADFD3] bg-[#FDFBF7] p-5 shadow-[0_1px_2px_rgba(20,33,43,0.04)] transition-shadow hover:shadow-md"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#EFE7DD] text-[#C2382B]">
                <Icon aria-hidden="true" className="h-[18px] w-[18px]" />
              </span>
              <h3 className="mt-4 font-hanken text-lg font-bold leading-snug text-[#14212B]">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5F6B73]">{body}</p>
              <ArrowLink href={link.href} className="mt-auto pt-6">
                {link.label}
              </ArrowLink>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
