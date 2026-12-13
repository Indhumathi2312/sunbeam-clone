import { pricingPageData } from "@/data/pages";
import { PageShell } from "@/components/PageShell";
import { ActionButton, SecondaryButton } from "@/components/ActionButton";

export default function PricingPage() {
  return (
    <PageShell>
      <section className="flex w-full max-w-[1200px] flex-col items-center gap-14 px-5 py-16 lg:py-24">
        <div className="flex w-full max-w-[760px] flex-col items-center gap-4 text-center">
          <h1 className="font-display text-[40px] font-medium leading-[1.2em] text-[#1a1a1a] md:text-[55px] lg:text-[64px]">
            {pricingPageData.title}
          </h1>
          <p className="font-sans-jost max-w-[560px] text-[19px] leading-[1.4em] text-[#535353] lg:text-[21px]">
            {pricingPageData.subtitle}
          </p>
        </div>

        <div className="grid w-full max-w-[960px] grid-cols-1 gap-3 rounded-[32px] bg-[#eeebe7] p-2 md:grid-cols-2">
          {pricingPageData.tiers.map((tier) => (
            <div
              key={tier.id}
              className={`flex flex-col justify-between gap-8 rounded-[24px] p-8 ${
                tier.featured ? "bg-white" : "bg-[#f8f6f4]"
              }`}
            >
              <div className="flex flex-col gap-5">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-[28px] font-medium text-[#1a1a1a]">
                    {tier.name}
                  </h2>
                  {tier.featured && (
                    <span className="rounded-full bg-[#dbfc74] px-3 py-1 font-sans-jost text-[13px] font-medium text-[#1a1a1a]">
                      Popular
                    </span>
                  )}
                </div>

                <div className="flex items-baseline gap-1">
                  <span className="font-display text-[48px] font-medium leading-none text-[#1a1a1a]">
                    {tier.price}
                  </span>
                  <span className="font-sans-jost text-[16px] text-[#535353]">
                    {tier.period}
                  </span>
                </div>

                <p className="font-sans-jost text-[16px] leading-[1.4em] text-[#52525b]">
                  {tier.description}
                </p>

                <ul className="m-0 flex list-none flex-col gap-3 p-0">
                  {tier.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-center gap-2.5 font-sans-jost text-[16px] text-[#1a1a1a]"
                    >
                      <span className="inline-block h-2 w-2 rounded-full bg-[#ccf062] ring-1 ring-[#1a1a1a]/20" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {tier.featured ? (
                <ActionButton label={tier.ctaLabel} href={tier.ctaHref} />
              ) : (
                <SecondaryButton label={tier.ctaLabel} href={tier.ctaHref} />
              )}
            </div>
          ))}
        </div>

        <div className="flex w-full max-w-[780px] flex-col gap-4">
          <h2 className="font-display text-center text-[32px] font-medium text-[#1a1a1a]">
            Frequently asked questions
          </h2>
          <div className="flex flex-col gap-3">
            {pricingPageData.faqs.map((faq) => (
              <div
                key={faq.q}
                className="rounded-[20px] border border-[#e9e6e1] bg-white p-6"
              >
                <h3 className="font-display text-[20px] font-medium text-[#1a1a1a]">
                  {faq.q}
                </h3>
                <p className="mt-2 font-sans-jost text-[16px] leading-[1.4em] text-[#52525b]">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
