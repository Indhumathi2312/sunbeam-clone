import { HeroSection } from "@/components/HeroSection";
import { LogosSection } from "@/components/LogosSection";
import { FeaturesSection } from "@/components/FeaturesSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { IntegrationsSection } from "@/components/IntegrationsSection";
import { CasesSection } from "@/components/CasesSection";
import { PageShell } from "@/components/PageShell";

export default function HomePage() {
  return (
    <PageShell>
      <HeroSection />
      <LogosSection />
      <FeaturesSection />
      <TestimonialsSection />
      <IntegrationsSection />
      <CasesSection />
    </PageShell>
  );
}
