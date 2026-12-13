import Link from "next/link";
import { casesData } from "@/data/cases";
import { PageShell } from "@/components/PageShell";

export default function CaseStudiesPage() {
  return (
    <PageShell>
      <section className="flex w-full max-w-[1200px] flex-col items-center gap-12 px-5 py-16 lg:py-24">
        <div className="flex w-full max-w-[780px] flex-col items-center gap-4 text-center">
          <h1 className="font-display text-[40px] font-medium leading-[1.2em] text-[#1a1a1a] md:text-[55px] lg:text-[64px]">
            {casesData.headingPrefix}{" "}
            <span className="text-[#a1a1aa]">{casesData.headingMuted}</span>
          </h1>
          <p className="font-sans-jost max-w-[540px] text-[19px] leading-[1.4em] text-[#535353] lg:text-[21px]">
            See how modern service teams use Sunbeam to retain clients, onboard
            faster, and double recurring orders.
          </p>
        </div>

        <div className="grid w-full grid-cols-1 gap-2 rounded-[32px] bg-[#eeebe7] p-2 md:grid-cols-3">
          {casesData.items.map((item) => (
            <Link key={item.id} href={item.href} className="sunbeam-case-card">
              <div className="sunbeam-case-card__bg">
                <img
                  src={item.previewImage}
                  alt={item.previewAlt}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="sunbeam-case-card__scrim" aria-hidden="true" />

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

              <h2 className="sunbeam-case-card__title font-sans-jost relative z-[2] line-clamp-2 text-[19px] font-normal leading-[1.4em] lg:text-[21px]">
                {item.title}
              </h2>
            </Link>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
