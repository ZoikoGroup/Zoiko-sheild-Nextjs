import { INTEGRATION_CONNECTORS } from './data';

export function IntegrationsGovernanceSection() {
  return (
    <section className="w-full bg-[#F5F4EF] py-11">
      <div className="mx-auto max-w-[1152px] px-4 sm:px-6 lg:px-0">
        <div className="max-w-[625px]">
          <p className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#D23B3B]">
            Integrations &amp; governance
          </p>
          <h2 className="mt-1.5 text-[24px] font-extrabold leading-[1.2] tracking-[-0.015em] text-[#1B1B18] sm:text-[26px] sm:leading-[31.2px]">
            Connections, permissions and who decides
          </h2>
          <p className="mt-2 text-[14.5px] leading-[22.48px] text-[#5C6670]">
            Connector categories are shown only where approved, with their supported mode, data
            direction, permissions and status from authoritative registries. Any operational action
            requires authenticated roles, applicable agreements and auditability.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {INTEGRATION_CONNECTORS.map((connector) => (
            <div
              key={connector.id}
              className="flex flex-col rounded-[9px] border border-[#E2DDD3] bg-white px-[19px] py-[18px]"
            >
              <div
                className="flex h-9 w-9 items-center justify-center rounded-[9px]"
                style={{ backgroundColor: connector.iconBg }}
              >
                <img
                  src={connector.icon}
                  alt=""
                  width={18}
                  height={18}
                  className="h-[18px] w-[18px]"
                />
              </div>

              <div className="mt-2.5 flex flex-wrap items-center gap-2">
                <h3 className="text-[15px] font-bold leading-[18.75px] tracking-[-0.01em] text-[#1B1B18]">
                  {connector.title}
                </h3>
                <span
                  className="inline-flex rounded-[5px] px-[7px] py-[2px] text-[9.5px] font-bold leading-[14.73px] tracking-[0.03em]"
                  style={{ backgroundColor: connector.badge.bg, color: connector.badge.text }}
                >
                  {connector.badge.label}
                </span>
              </div>

              <p className="mt-2 flex-1 text-[12.5px] leading-[19.38px] text-[#5C6670]">
                {connector.description}
              </p>

              <p className="mt-3 text-[11px] leading-[17.05px] text-[#5C6670]">
                {connector.meta}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-[18px] flex items-center gap-[11px] rounded-[9px] border border-[#DDD0EA] bg-[#F0EBF5] px-4 py-[13px]">
          <div className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-[8px] bg-[#6B4E8F]">
            <img
              src="/images/security-solutions/icon-ai-guidance.svg"
              alt=""
              width={16}
              height={16}
              className="h-4 w-4"
            />
          </div>
          <p className="text-[12.5px] leading-[19.38px] text-[#4A3368]">
            AI suggestions are guidance, not authorization. Nothing connects, changes or acts on
            your systems without your authenticated people, agreements and explicit permissions.
          </p>
        </div>
      </div>
    </section>
  );
}
