import { integrationsData } from "@/data/integrations";
import { ActionButton } from "./ActionButton";
import { IntegrationsHubMascot } from "./Mascots";

export function IntegrationsSection() {
  return (
    <section
      id="integrations"
      className="flex w-full flex-col items-center overflow-hidden bg-[#fafaf9] py-10 min-[1200px]:py-20"
    >
      <div className="flex w-full max-w-[1240px] flex-col items-center gap-10 overflow-hidden min-[810px]:px-5">
        {/* Heading + CTA */}
        <div className="flex w-full max-w-[780px] flex-col items-center gap-8 px-5 min-[810px]:px-0">
          <h2 className="font-display text-center text-[39px] font-medium leading-[1.2em] text-[#1a1a1a] min-[320px]:text-[44px] min-[1200px]:text-[54px]">
            {integrationsData.heading}
          </h2>
          <ActionButton
            label={integrationsData.ctaLabel}
            href={integrationsData.ctaHref}
          />
        </div>

        {/* Concentric Orbital Rings & Floating Tool Badges */}
        <div className="relative h-[389px] w-full overflow-hidden min-[810px]:h-[544px]">
          {/* Outer Decorative Halo */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-[582px] left-1/2 aspect-square w-[965px] -translate-x-1/2 rounded-full border-[1.5px] border-[#eeebe7] opacity-40 min-[810px]:-bottom-[742px] min-[810px]:w-[1286px]"
            style={{
              background:
                "radial-gradient(86.7% 32.76% at 50% 32.76%, #fafaf8 29.43%, #f5f4f1 100%)",
            }}
          />

          {/* Large Orbital Ring (1100px desktop / 825px mobile) */}
          <div className="orbit-outer-ring">
            <div
              className="absolute inset-[39px] rounded-full border-[1.5px] border-[#eeebe7] min-[810px]:inset-[52px]"
              style={{
                background:
                  "radial-gradient(149.55% 149.55% at 50% -16.87%, rgba(234, 230, 225, 0) 10.89%, rgba(234, 230, 225, 0.6) 100%)",
              }}
            />
            {integrationsData.outerRingIcons.map((item) => {
              const usesNoTransform =
                item.id === "outer-linear" || item.id === "outer-gdrive";
              return (
                <div
                  key={item.id}
                  className={`orbit-badge ${item.positionClass} ${
                    usesNoTransform ? "orbit-badge-abs" : ""
                  }`}
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="h-[27px] w-[27px] object-contain min-[810px]:h-9 min-[810px]:w-9"
                  />
                </div>
              );
            })}
          </div>

          {/* Inner Orbital Ring (860px desktop / 645px mobile) */}
          <div className="orbit-inner-ring">
            <div
              className="absolute inset-[39px] rounded-full border-[1.5px] border-[#eeebe7] min-[810px]:inset-[52px]"
              style={{
                background:
                  "radial-gradient(149.55% 149.55% at 50% -16.87%, rgba(234, 230, 225, 0) 10.89%, rgba(234, 230, 225, 0.6) 100%)",
              }}
            />
            {integrationsData.innerRingIcons.map((item) => (
              <div
                key={item.id}
                className={`orbit-badge orbit-badge-abs ${item.positionClass}`}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  className="h-[27px] w-[27px] object-contain min-[810px]:h-9 min-[810px]:w-9"
                />
              </div>
            ))}
          </div>

          {/* Center Animated Hub Mascot */}
          <div className="animate-mascot-float-slow absolute top-[300px] left-1/2 z-[2] h-[136px] w-[136px] -translate-x-1/2 min-[810px]:top-[436px] min-[810px]:h-[174px] min-[810px]:w-[174px]">
            <IntegrationsHubMascot />
          </div>
        </div>
      </div>
    </section>
  );
}
