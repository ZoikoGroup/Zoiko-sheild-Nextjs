import React from "react";
import { Lock, ShieldCheck, User, type LucideIcon } from "lucide-react";
import { DECISION_RIGHTS, type RightValue } from "./data";
import { Container, SectionHeader } from "./shared";

const PILLARS: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: "Roles & separation",
    description: "Distinct read, approve and administer roles, scoped per entity and auditable.",
    icon: User,
  },
  {
    title: "AI & decision boundary",
    description: "AI assists analysis; it proposes, humans decide. No autonomous authority by default.",
    icon: Lock,
  },
  {
    title: "Data & evidence impact",
    description: "New data categories, residency or retention changes are disclosed and reviewed.",
    icon: ShieldCheck,
  },
];

const PILL: Record<RightValue, { label: string; className: string }> = {
  yes: { label: "Yes", className: "bg-[#E8F4EC] text-[#2E7D4F]" },
  no: { label: "No", className: "bg-[#EDEAE4] text-[#5F6B73]" },
  none: { label: "—", className: "bg-[#EDEAE4] text-[#5F6B73]" },
  approval: { label: "Approval", className: "bg-[#FBF0D9] text-[#8A6212]" },
  audited: { label: "Audited", className: "bg-[#FBF0D9] text-[#8A6212]" },
};

function Pill({ value, column }: { value: RightValue; column: string }) {
  const { label, className } = PILL[value];
  return (
    <span className={`inline-flex min-w-[28px] justify-center rounded px-2 py-1 text-[11px] font-bold ${className}`}>
      <span aria-hidden={value === "none"}>{label}</span>
      {value === "none" && <span className="sr-only">Not applicable for {column}</span>}
    </span>
  );
}

export default function DecisionRightsSection() {
  return (
    <section aria-labelledby="decision-rights-title" className="bg-white py-14 sm:py-16">
      <Container>
        <SectionHeader
          id="decision-rights-title"
          eyebrow="Governance & decision rights"
          title="Who can do what — and what AI cannot"
          intro="Roles, decision rights and data-impact constraints are explicit. AI suggestions are never authorization; any operational action follows approved permissions and audit."
        />

        <ul className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          {PILLARS.map(({ title, description, icon: Icon }) => (
            <li key={title} className="rounded-xl border border-[#E4DED3] p-5">
              <h3 className="flex items-center gap-2 text-[15px] font-bold text-[#14191E]">
                <Icon aria-hidden="true" className="h-4 w-4 text-[#123B4A]" />
                {title}
              </h3>
              <p className="mt-2 text-[13px] leading-relaxed text-[#646B70]">{description}</p>
            </li>
          ))}
        </ul>

        <div className="mt-8 overflow-x-auto">
          <table className="w-full min-w-[520px] border-collapse text-left">
            <caption className="sr-only">Illustrative decision rights by action class</caption>
            <thead>
              <tr className="border-b border-[#E4DED3] text-[11px] font-bold uppercase tracking-[0.1em] text-[#3D4349]">
                <th scope="col" className="py-3 pr-4">Action class</th>
                <th scope="col" className="w-[90px] py-3 text-center">Read</th>
                <th scope="col" className="w-[90px] py-3 text-center">Approve</th>
                <th scope="col" className="w-[90px] py-3 text-center">Act</th>
              </tr>
            </thead>
            <tbody>
              {DECISION_RIGHTS.map((row) => (
                <tr key={row.action} className="border-b border-[#E4DED3]">
                  <th scope="row" className="py-3 pr-4 text-[13px] font-normal text-[#14191E]">
                    {row.action}
                  </th>
                  <td className="py-3 text-center"><Pill value={row.read} column="Read" /></td>
                  <td className="py-3 text-center"><Pill value={row.approve} column="Approve" /></td>
                  <td className="py-3 text-center"><Pill value={row.act} column="Act" /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-xs text-[#646B70]">
          Illustrative decision-rights model, verified against Features and your agreement — not an entitlement claim.
        </p>
      </Container>
    </section>
  );
}
