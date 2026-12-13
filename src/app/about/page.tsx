import { aboutPageData } from "@/data/pages";
import { siteConfig } from "@/data/site";
import { PageShell } from "@/components/PageShell";
import { ActionButton, SecondaryButton } from "@/components/ActionButton";

export default function AboutPage() {
  return (
    <PageShell>
      <section className="flex w-full max-w-[1200px] flex-col items-center gap-12 px-5 py-16 lg:py-24">
        <div className="flex w-full max-w-[780px] flex-col items-center gap-5 text-center">
          <h1 className="font-display text-[40px] font-medium leading-[1.2em] text-[#1a1a1a] md:text-[55px] lg:text-[64px]">
            {aboutPageData.title}
          </h1>
          <p className="font-sans-jost max-w-[560px] text-[19px] leading-[1.4em] text-[#535353] lg:text-[21px]">
            {aboutPageData.subtitle}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <ActionButton
              label={siteConfig.primaryCta.label}
              href={siteConfig.primaryCta.href}
            />
            <SecondaryButton label="See case studies" href="/case-studies" />
          </div>
        </div>

        <div className="grid w-full grid-cols-1 gap-3 rounded-[32px] bg-[#eeebe7] p-2 md:grid-cols-3">
          {aboutPageData.values.map((val) => (
            <div
              key={val.title}
              className="flex flex-col gap-3 rounded-[24px] bg-white p-8"
            >
              <h2 className="font-display text-[24px] font-medium text-[#1a1a1a]">
                {val.title}
              </h2>
              <p className="font-sans-jost text-[16px] leading-[1.45em] text-[#52525b]">
                {val.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
