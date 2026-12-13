import { PageShell } from "@/components/PageShell";
import { ActionButton, SecondaryButton } from "@/components/ActionButton";
import { siteConfig } from "@/data/site";

export default function NotFound() {
  return (
    <PageShell>
      <section className="flex w-full max-w-[780px] flex-col items-center gap-6 px-5 py-24 text-center">
        <span className="rounded-full border border-[#e9e6e1] bg-[#eeebe7] px-4 py-1 font-sans-jost text-[14px] font-medium text-[#1a1a1a]">
          404
        </span>
        <h1 className="font-display text-[40px] font-medium leading-[1.2em] text-[#1a1a1a] md:text-[55px]">
          Page not found
        </h1>
        <p className="font-sans-jost max-w-[460px] text-[19px] leading-[1.4em] text-[#535353]">
          The page you are looking for moved or does not exist. Head back to
          the Sunbeam homepage to explore.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <SecondaryButton label="Back to home" href="/" />
          <ActionButton
            label={siteConfig.primaryCta.label}
            href={siteConfig.primaryCta.href}
          />
        </div>
      </section>
    </PageShell>
  );
}
