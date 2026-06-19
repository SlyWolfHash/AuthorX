import { DivineOriginInvestigation } from "@/components/DivineOriginInvestigation";
import { FoundationParableSticky } from "@/components/FoundationParableSticky";
import { FoundationVerse } from "@/components/FoundationVerse";
import { PageShell } from "@/components/PageShell";

export const metadata = {
  title: "The Architecture of Divine Origin | Author X",
  description:
    "An investigation into the origin of the Qur'an through elimination.",
};

export default function DivineOriginPage() {
  return (
    <PageShell>
      <FoundationVerse />
      <FoundationParableSticky />
      <DivineOriginInvestigation />
    </PageShell>
  );
}
