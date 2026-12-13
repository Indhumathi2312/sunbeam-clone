import Link from "next/link";
import { footerData } from "@/data/footer";
import { siteConfig } from "@/data/site";
import { ActionButton } from "./ActionButton";
import { FooterGreenMascot } from "./Mascots";

export function FooterSection() {
  return (
    <footer
      id="footer"
      className="relative flex w-full flex-col items-center overflow-visible bg-[#fafaf9] px-5 pb-10 min-[1200px]:pb-[60px]"
    >
      {/* Pre-footer CTA Banner */}
      <div
        id="cta"
        className="relative flex w-full max-w-[1200px] flex-col items-center justify-start px-5 pt-20 pb-10 min-[810px]:pt-[256px] min-[810px]:pb-20"
      >
        {/* Blurred Accent Dots */}
        <div aria-hidden="true" className="footer-dec-pink-dot" />
        <div aria-hidden="true" className="footer-dec-green-dot" />

        {/* Mr. Green Mascot */}
        <div
          aria-hidden="true"
          className="footer-dec-green animate-mascot-float"
        >
          <FooterGreenMascot />
        </div>

        {/* Mr. Violet Mascot */}
        <div
          aria-hidden="true"
          className="footer-dec-violet animate-mascot-float-slow"
        >
          <img
            src={footerData.decorations.violetMascot.src}
            alt={footerData.decorations.violetMascot.alt}
            className="h-full w-full object-cover"
          />
        </div>

        {/* Top Cloud */}
        <div aria-hidden="true" className="footer-dec-cloud-top">
          <img
            src={footerData.decorations.cloudTop.src}
            alt={footerData.decorations.cloudTop.alt}
            className="h-full w-full object-contain"
          />
        </div>

        {/* Mr. Blue Mascot */}
        <div
          aria-hidden="true"
          className="footer-dec-blue animate-mascot-float"
        >
          <img
            src={footerData.decorations.blueMascot.src}
            alt={footerData.decorations.blueMascot.alt}
            className="h-full w-full object-contain"
          />
        </div>

        {/* CTA Copy & Button */}
        <div className="relative z-[2] flex w-full max-w-[780px] flex-col items-center gap-8">
          <div className="flex w-full flex-col items-center gap-1">
            <h2 className="font-display text-center text-[40px] font-medium leading-[1.2em] text-[#1a1a1a] min-[810px]:text-[55px] min-[1200px]:text-[64px]">
              {footerData.cta.title}
            </h2>
            <p className="font-sans-jost text-center text-[18px] font-normal leading-[1.4em] text-[#535353] min-[320px]:text-[19px] md:text-[21px]">
              {footerData.cta.subtitle}
            </p>
          </div>
          <ActionButton
            label={footerData.cta.buttonLabel}
            href={footerData.cta.buttonHref}
          />
        </div>
      </div>

      {/* Glassmorphic Footer Card */}
      <div className="relative z-[2] flex w-full max-w-[1200px] flex-col items-start gap-10 rounded-[24px] border border-[#eeebe7] bg-white/80 px-5 py-10 backdrop-blur-[20px] min-[810px]:px-10">
        <div className="flex w-full flex-col gap-10 min-[810px]:px-5">
          <div className="flex w-full flex-wrap items-start justify-between gap-x-[91px] gap-y-10 min-[810px]:gap-x-12 min-[810px]:gap-y-[88px] min-[1200px]:gap-[91px]">
            {/* Brand & Social Column */}
            <div className="flex w-full flex-col items-start gap-2 min-[810px]:w-auto min-[810px]:min-w-[240px] min-[810px]:flex-1 min-[810px]:gap-10">
              <Link
                href="/"
                className="font-display text-[26px] font-extrabold leading-none tracking-[-0.03em] text-[#1a1a1a] no-underline"
              >
                {siteConfig.brandName}
              </Link>

              <div className="flex items-center gap-2">
                {footerData.socialLinks.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex h-11 w-11 items-center justify-center rounded-[8px] bg-[#fafaf9] transition-colors hover:bg-[#eeebe7]"
                  >
                    <img
                      src={social.icon}
                      alt=""
                      className="h-5 w-5 object-contain"
                    />
                  </a>
                ))}
              </div>
            </div>

            {/* Link Columns */}
            {footerData.columns.map((column) => (
              <div
                key={column.heading}
                className="flex min-w-[100px] flex-col items-start gap-4"
              >
                <p className="font-sans-jost text-[16px] font-medium leading-[1.4em] text-[#535353]">
                  {column.heading}
                </p>
                <ul className="m-0 flex list-none flex-col items-start gap-4 p-0">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="font-sans-jost text-[16px] font-medium leading-[1.4em] text-[#1a1a1a] no-underline transition-colors hover:text-[#535353]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Copyright Row */}
          <p className="font-sans-jost text-[14px] font-medium leading-[1.4em] text-[#1a1a1a]">
            {footerData.copyright.text}{" "}
            <a
              href={footerData.copyright.authorHref}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#1a1a1a] underline-offset-4 transition-colors hover:text-[#535353] hover:underline"
            >
              {footerData.copyright.authorLabel}
            </a>
          </p>
        </div>
      </div>

      {/* Bottom Cloud Decoration */}
      <div aria-hidden="true" className="footer-dec-cloud-bottom">
        <img
          src={footerData.decorations.cloudBottom.src}
          alt={footerData.decorations.cloudBottom.alt}
          className="h-full w-full object-contain"
        />
      </div>
    </footer>
  );
}
