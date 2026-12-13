import { PageShell } from "@/components/PageShell";

export default function TermsPage() {
  return (
    <PageShell>
      <article className="flex w-full max-w-[820px] flex-col gap-8 px-5 py-16 lg:py-24">
        <h1 className="font-display text-[40px] font-medium leading-[1.2em] text-[#1a1a1a] md:text-[54px]">
          Terms of Service &amp; Privacy Policy
        </h1>

        <section className="flex flex-col gap-3 rounded-[24px] border border-[#e9e6e1] bg-white p-8">
          <h2 className="font-display text-[24px] font-medium text-[#1a1a1a]">
            Terms of Service
          </h2>
          <p className="font-sans-jost text-[16px] leading-[1.5em] text-[#52525b]">
            By using Sunbeam, you agree to maintain accurate workspace account
            details and use the platform solely for lawful business operations,
            project management, client communication, and billing.
          </p>
        </section>

        <section
          id="privacy"
          className="flex flex-col gap-3 rounded-[24px] border border-[#e9e6e1] bg-white p-8"
        >
          <h2 className="font-display text-[24px] font-medium text-[#1a1a1a]">
            Privacy Policy
          </h2>
          <p className="font-sans-jost text-[16px] leading-[1.5em] text-[#52525b]">
            Sunbeam respects your privacy and stores only the information
            required to operate your workspace, process authorized invoices, and
            provide customer support. We never sell workspace or client data to
            third parties.
          </p>
        </section>
      </article>
    </PageShell>
  );
}
