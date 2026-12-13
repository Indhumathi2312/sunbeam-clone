import { testimonialsData } from "@/data/testimonials";
import { SecondaryButton } from "./ActionButton";

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="flex w-full flex-col items-center overflow-hidden py-10 min-[1200px]:py-20"
    >
      <div className="flex w-full max-w-[1200px] flex-col items-center gap-10 px-5">
        <div className="flex w-full max-w-[780px] flex-col items-center">
          <h2 className="font-display text-center text-[39px] font-medium leading-[1.2em] text-[#1a1a1a] min-[320px]:text-[44px] min-[1200px]:text-[54px]">
            {testimonialsData.heading}
          </h2>
        </div>

        {/* 3-column Staggered Testimonials Grid */}
        <div className="flex w-full max-w-[1000px] flex-col items-start gap-6 min-[810px]:flex-row min-[810px]:gap-3">
          {testimonialsData.columns.map((column, colIndex) => {
            const isMiddle = colIndex === 1;
            return (
              <div
                key={colIndex}
                className={`flex w-full flex-1 flex-col items-center gap-6 ${
                  isMiddle ? "min-[810px]:pt-0" : "min-[810px]:pt-6"
                }`}
              >
                {column.map((item) => (
                  <article
                    key={item.id}
                    className="relative flex h-[300px] w-full flex-col items-start justify-between overflow-hidden rounded-[24px] border border-[#e9e6e1] bg-white px-5 pt-12 pb-5"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-3.5 right-5 h-10 w-10"
                    >
                      <img
                        src="/svg/quote-icon.svg"
                        alt=""
                        className="h-full w-full"
                      />
                    </div>

                    <p className="font-sans-jost relative z-[1] text-[16px] font-normal leading-[1.4em] text-[#1a1a1a]">
                      {item.quote}
                    </p>

                    <div className="flex w-full items-center gap-5">
                      <div className="flex flex-1 flex-col items-start">
                        <p className="font-sans-jost text-[14px] font-medium leading-[1.4em] text-[#1a1a1a]">
                          {item.name}
                        </p>
                        <p className="font-sans-jost text-[14px] font-normal leading-[1.4em] text-[#71717a]">
                          {item.role}
                        </p>
                      </div>
                      <div className="h-10 w-10 shrink-0 overflow-hidden rounded-[8px]">
                        <img
                          src={item.avatar}
                          alt={item.avatarAlt}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            );
          })}
        </div>

        <SecondaryButton
          label={testimonialsData.ctaLabel}
          href={testimonialsData.ctaHref}
          variant="stone"
        />
      </div>
    </section>
  );
}
