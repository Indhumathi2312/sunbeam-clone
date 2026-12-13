import Link from "next/link";
import { casesData } from "@/data/cases";
import { SecondaryButton } from "./ActionButton";

export function CasesSection() {
  return (
    <section
      id="cases"
      className="flex w-full flex-col items-center overflow-hidden bg-[#fafaf9] pt-10 pb-20 min-[1200px]:py-20"
    >
      <div className="flex w-full max-w-[1200px] flex-col items-center gap-10 px-5">
        {/* Title Row */}
        <div className="flex w-full flex-col items-start justify-between gap-6 min-[810px]:flex-row min-[810px]:items-end">
          <h2 className="font-display max-w-[600px] text-left text-[39px] font-medium leading-[1.2em] text-[#1a1a1a] min-[320px]:text-[44px] min-[1200px]:text-[54px]">
            {casesData.headingPrefix}{" "}
            <span className="text-[#a1a1aa]">{casesData.headingMuted}</span>
          </h2>
          <SecondaryButton
            label={casesData.ctaLabel}
            href={casesData.ctaHref}
            variant="stone"
          />
        </div>

        {/* Case Study Cards Container */}
        <div className="grid w-full grid-cols-1 gap-2 rounded-[32px] bg-[#eeebe7] p-2 min-[810px]:max-w-[770px] min-[810px]:grid-cols-3 min-[1200px]:max-w-full">
          {casesData.items.map((item) => (
            <Link key={item.id} href={item.href} className="sunbeam-case-card">
              {/* Hover Background Image + Scrim */}
              <div className="sunbeam-case-card__bg">
                <img
                  src={item.previewImage}
                  alt={item.previewAlt}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="sunbeam-case-card__scrim" aria-hidden="true" />

              {/* Top Logo & Animated Arrow */}
              <div className="relative z-[2] flex w-full items-center justify-between py-5">
                <div
                  className="sunbeam-case-card__logo relative h-[30px] opacity-80"
                  style={{ aspectRatio: item.logoAspect }}
                >
                  <img
                    src={item.logo}
                    alt={item.logoAlt}
                    className="h-full w-full object-contain object-left"
                  />
                </div>
                <span className="sunbeam-case-card__arrow" aria-hidden="true">
                  <img
                    src="/svg/arrow-right.svg"
                    alt=""
                    className="h-[11px] w-[13px]"
                  />
                </span>
              </div>

              {/* Bottom Title */}
              <h6 className="sunbeam-case-card__title font-sans-jost relative z-[2] line-clamp-2 text-[18px] font-normal leading-[1.4em] min-[320px]:text-[19px] md:text-[21px]">
                {item.title}
              </h6>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
