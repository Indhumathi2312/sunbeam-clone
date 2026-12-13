import { contactPageData } from "@/data/pages";
import { siteConfig } from "@/data/site";
import { PageShell } from "@/components/PageShell";
import { ActionButton } from "@/components/ActionButton";

export default function ContactPage() {
  return (
    <PageShell>
      <section className="flex w-full max-w-[900px] flex-col items-center gap-10 px-5 py-16 lg:py-24">
        <div className="flex w-full max-w-[680px] flex-col items-center gap-4 text-center">
          <h1 className="font-display text-[40px] font-medium leading-[1.2em] text-[#1a1a1a] md:text-[55px] lg:text-[64px]">
            {contactPageData.title}
          </h1>
          <p className="font-sans-jost text-[19px] leading-[1.4em] text-[#535353] lg:text-[21px]">
            {contactPageData.subtitle}
          </p>
        </div>

        <div className="flex w-full max-w-[640px] flex-col gap-5 rounded-[32px] bg-[#eeebe7] p-2">
          <form
            action={`mailto:${contactPageData.email}`}
            method="post"
            encType="text/plain"
            className="flex flex-col gap-4 rounded-[24px] bg-white p-6 sm:p-8"
          >
            <label className="flex flex-col gap-1.5 font-sans-jost text-[14px] font-medium text-[#1a1a1a]">
              <span>Name</span>
              <input
                type="text"
                name="name"
                required
                placeholder="Alex Morgan"
                className="h-11 rounded-xl border border-[#e9e6e1] bg-[#fafaf9] px-4 font-sans-jost text-[16px] text-[#1a1a1a] outline-none focus:border-[#1a1a1a]"
              />
            </label>

            <label className="flex flex-col gap-1.5 font-sans-jost text-[14px] font-medium text-[#1a1a1a]">
              <span>Work email</span>
              <input
                type="email"
                name="email"
                required
                placeholder="alex@company.com"
                className="h-11 rounded-xl border border-[#e9e6e1] bg-[#fafaf9] px-4 font-sans-jost text-[16px] text-[#1a1a1a] outline-none focus:border-[#1a1a1a]"
              />
            </label>

            <label className="flex flex-col gap-1.5 font-sans-jost text-[14px] font-medium text-[#1a1a1a]">
              <span>How can we help?</span>
              <textarea
                name="message"
                rows={4}
                required
                placeholder="Tell us about your team and service workflow..."
                className="rounded-xl border border-[#e9e6e1] bg-[#fafaf9] p-4 font-sans-jost text-[16px] text-[#1a1a1a] outline-none focus:border-[#1a1a1a]"
              />
            </label>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <button
                type="submit"
                className="sunbeam-secondary-btn cursor-pointer"
              >
                Send message
              </button>
              <ActionButton
                label={siteConfig.primaryCta.label}
                href={siteConfig.primaryCta.href}
              />
            </div>
          </form>
        </div>
      </section>
    </PageShell>
  );
}
