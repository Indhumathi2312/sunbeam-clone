import { logosData } from "@/data/logos";
import { SecondaryButton } from "./ActionButton";

export function LogosSection() {
  const allLogos = [...logosData.row1, ...logosData.row2];

  return (
    <section className="flex w-full flex-col items-center py-10 min-[1200px]:py-20">
      <div className="flex w-full max-w-[1200px] flex-col items-center gap-10 px-5">
        <p className="font-sans-jost text-center text-[18px] font-normal leading-[1.4em] text-[#535353] min-[320px]:text-[19px] md:text-[21px]">
          {logosData.title}
        </p>

        {/* Desktop 2-row Grid with Hover Blur & CTA Overlay */}
        <div className="sunbeam-logos-grid hidden min-[1200px]:flex">
          <div className="sunbeam-logos-rows">
            <div className="flex w-full items-center justify-center gap-5">
              {logosData.row1.map((logo) => (
                <div
                  key={logo.id}
                  className="flex aspect-[3.10811] w-[230px] items-center justify-center"
                >
                  <img
                    src={logo.src}
                    alt={logo.alt}
                    className="h-full w-full object-contain opacity-85"
                  />
                </div>
              ))}
            </div>
            <div className="flex w-full items-center justify-center gap-5">
              {logosData.row2.map((logo) => (
                <div
                  key={logo.id}
                  className="flex aspect-[3.10811] w-[230px] items-center justify-center"
                >
                  <img
                    src={logo.src}
                    alt={logo.alt}
                    className="h-full w-full object-contain opacity-85"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="sunbeam-logos-overlay">
            <SecondaryButton
              label={logosData.ctaLabel}
              href={logosData.ctaHref}
              variant="stone"
            />
          </div>
        </div>

        {/* Tablet & Mobile Infinite Marquee */}
        <div className="w-full overflow-hidden rounded-[10px] min-[1200px]:hidden">
          <div className="sunbeam-marquee-track">
            {[...allLogos, ...allLogos].map((logo, idx) => (
              <div
                key={`${logo.id}-${idx}`}
                className="flex aspect-[3.10811] w-[200px] shrink-0 items-center justify-center sm:w-[230px]"
              >
                <img
                  src={logo.src}
                  alt={logo.alt}
                  className="h-full w-full object-contain opacity-85"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
