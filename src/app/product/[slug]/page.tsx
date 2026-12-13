import { notFound } from "next/navigation";
import { productPagesData } from "@/data/pages";
import { siteConfig } from "@/data/site";
import { PageShell } from "@/components/PageShell";
import { ActionButton, SecondaryButton } from "@/components/ActionButton";

export function generateStaticParams() {
  return Object.keys(productPagesData).map((slug) => ({ slug }));
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = productPagesData[slug];
  if (!page) notFound();

  return (
    <PageShell>
      <section className="flex w-full max-w-[1200px] flex-col items-center gap-12 px-5 py-16 lg:py-24">
        <div className="flex w-full max-w-[780px] flex-col items-center gap-5 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#e9e6e1] bg-[#eeebe7] px-4 py-1.5">
            <img src={page.icon} alt="" className="h-5 w-5" />
            <span className="font-sans-jost text-[14px] font-medium text-[#1a1a1a]">
              {page.badge}
            </span>
          </div>

          <h1 className="font-display text-[40px] font-medium leading-[1.2em] text-[#1a1a1a] md:text-[55px] lg:text-[64px]">
            {page.title}
          </h1>

          <p className="font-sans-jost max-w-[560px] text-[19px] leading-[1.4em] text-[#535353] lg:text-[21px]">
            {page.subtitle}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <ActionButton
              label={siteConfig.primaryCta.label}
              href={siteConfig.primaryCta.href}
            />
            <SecondaryButton label="Contact us" href="/contact" />
          </div>
        </div>

        <div className="w-full overflow-hidden rounded-[24px] bg-[#eeebe7] p-4 sm:p-8">
          <div className="overflow-hidden rounded-[16px] shadow-[0_20px_30px_rgba(0,0,0,0.08)]">
            <img
              src={page.screenshot}
              alt={page.screenshotAlt}
              className="h-auto w-full object-cover"
            />
          </div>
        </div>

        <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-3">
          {page.highlights.map((item) => (
            <div
              key={item.title}
              className="flex flex-col gap-2 rounded-[24px] border border-[#e9e6e1] bg-white p-6"
            >
              <h2 className="font-display text-[22px] font-medium text-[#1a1a1a]">
                {item.title}
              </h2>
              <p className="font-sans-jost text-[16px] leading-[1.4em] text-[#52525b]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
