import type { ReactNode } from "react";
import { TravelingBrushLines } from "@/components/BrushLines";
import { Footer } from "@/components/Footer";
import { SiteHeader } from "@/components/SiteHeader";

type PageShellProps = {
  children: ReactNode;
};

export function PageShell({ children }: PageShellProps) {
  return (
    <main className="relative min-h-screen">
      <SiteHeader />
      <TravelingBrushLines />
      <div className="relative z-10">{children}</div>
      <div className="relative z-10">
        <Footer />
      </div>
    </main>
  );
}
