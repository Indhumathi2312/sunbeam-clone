import { featuresData } from "@/data/features";
import { ActionButton } from "./ActionButton";

export function FeaturesSection() {
  return (
    <section
      id="features"
      className="flex w-full flex-col items-center overflow-x-clip py-10"
    >
      <div className="flex w-full flex-col items-center gap-10 px-5">
        {/* Section Heading */}
        <div className="flex w-full max-w-[1200px] items-end justify-start">
          <h2 className="font-display max-w-[780px] text-left text-[39px] font-medium leading-[1.2em] text-[#1a1a1a] min-[320px]:text-[44px] min-[1200px]:text-[54px]">
            {featuresData.heading}
          </h2>
        </div>

        {/* Sticky Feature Cards */}
        <div className="flex w-full max-w-[1200px] flex-col items-center gap-10">
          {featuresData.cards.map((card) => (
            <div
              key={card.id}
              style={{ top: `${card.stickyTop}px` }}
              className="z-[1] flex w-full flex-col items-start gap-8 rounded-[24px] bg-[#eeebe7] p-6 min-[810px]:sticky min-[810px]:h-[580px] min-[810px]:flex-row min-[810px]:gap-10 min-[810px]:p-10"
            >
              {/* Left Text Column */}
              <div className="flex h-full w-full flex-col items-start justify-between gap-10 min-[810px]:w-[46%] min-[810px]:shrink-0 min-[1200px]:w-[540px]">
                <div className="flex w-full flex-col items-start gap-5">
                  <h3 className="font-display text-[26px] font-medium leading-[1.2em] text-[#1a1a1a] min-[788px]:text-[32px] min-[1200px]:text-[42px]">
                    {card.title}
                  </h3>
                  <p className="font-sans-jost text-[16px] font-normal leading-[1.4em] text-[#52525b]">
                    {card.description}
                  </p>
                  <div className="flex flex-wrap gap-2 min-[810px]:flex-col">
                    {card.tags.map((tag) => (
                      <div
                        key={tag.label}
                        className="inline-flex w-fit items-center gap-2 rounded-[24px] border border-[#e9e6e1] bg-[#fafafa] px-3 py-1.5"
                      >
                        <img
                          src={tag.icon}
                          alt=""
                          className="h-5 w-5 shrink-0"
                        />
                        <span className="font-sans-jost text-[14px] font-normal leading-[20px] text-[#1c1917]">
                          {tag.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <ActionButton label={card.ctaLabel} href={card.ctaHref} />
              </div>

              {/* Right Preview Image */}
              <div className="relative h-[300px] w-full overflow-hidden rounded-[20px] sm:h-[400px] min-[810px]:h-[500px] min-[810px]:flex-1">
                <img
                  src={card.image}
                  alt={card.imageAlt}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
