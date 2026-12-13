import { notFound } from "next/navigation";
import { casesData } from "@/data/cases";
import { siteConfig } from "@/data/site";
import { PageShell } from "@/components/PageShell";
import { ActionButton, SecondaryButton } from "@/components/ActionButton";

export function generateStaticParams() {
  return casesData.items.map((item) => ({ slug: item.slug }));
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = casesData.items.find((c) => c.slug === slug);
  if (!item) notFound();

  return (
    <PageShell>
      <article className="flex w-full max-w-[1000px] flex-col gap-10 px-5 py-16 lg:py-24">
        <div className="flex flex-col items-start gap-6">
          <div className="flex items-center gap-4">
            <div
              className="relative h-[30px]"
              style={{ aspectRatio: item.logoAspect }}
            >
              <img
                src={item.logo}
                alt={item.logoAlt}
                className="h-full w-full object-contain object-left"
              />
            </div>
            <span className="rounded-full border border-[#e9e6e1] bg-[#eeebe7] px-3 py-1 font-sans-jost text-[14px] font-medium text-[#1a1a1a]">
              {item.metric}
            </span>
          </div>

          <h1 className="font-display text-[36px] font-medium leading-[1.2em] text-[#1a1a1a] md:text-[48px] lg:text-[54px]">
            {item.title}
          </h1>

          <p className="font-sans-jost text-[19px] leading-[1.4em] text-[#535353] lg:text-[21px]">
            {item.summary}
          </p>
        </div>

        <div className="aspect-[16/9] w-full overflow-hidden rounded-[24px] bg-[#eeebe7]">
          <img
            src={item.previewImage}
            alt={item.previewAlt}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="flex flex-col gap-3 rounded-[24px] border border-[#e9e6e1] bg-white p-8">
            <h2 className="font-display text-[24px] font-medium text-[#1a1a1a]">
              The challenge
            </h2>
            <p className="font-sans-jost text-[16px] leading-[1.5em] text-[#52525b]">
              {item.challenge}
            </p>
          </div>
          <div className="flex flex-col gap-3 rounded-[24px] border border-[#e9e6e1] bg-[#eeebe7] p-8">
            <h2 className="font-display text-[24px] font-medium text-[#1a1a1a]">
              The solution
            </h2>
            <p className="font-sans-jost text-[16px] leading-[1.5em] text-[#52525b]">
              {item.solution}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-4 rounded-[24px] border border-[#e9e6e1] bg-white p-8">
          <h2 className="font-display text-[24px] font-medium text-[#1a1a1a]">
            Key results
          </h2>
          <ul className="m-0 flex list-disc flex-col gap-2 pl-5 font-sans-jost text-[16px] text-[#52525b]">
            {item.results.map((res) => (
              <li key={res}>{res}</li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <ActionButton
            label={siteConfig.primaryCta.label}
            href={siteConfig.primaryCta.href}
          />
          <SecondaryButton label="All case studies" href="/case-studies" />
        </div>
      </article>
    </PageShell>
  );
}
