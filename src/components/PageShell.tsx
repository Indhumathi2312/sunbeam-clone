import { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { FooterSection } from "./FooterSection";
import { FloatingBadge } from "./FloatingBadge";

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex min-h-screen w-full flex-col items-center overflow-x-clip bg-[#fafaf9]">
      <Navbar />
      <div className="h-20 w-full shrink-0" aria-hidden="true" />
      <main className="flex w-full flex-1 flex-col items-center bg-[#fafaf9]">
        {children}
      </main>
      <FooterSection />
      <FloatingBadge />
    </div>
  );
}
