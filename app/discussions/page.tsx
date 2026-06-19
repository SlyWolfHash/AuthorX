import { DiscussionPreview } from "@/components/DiscussionPreview";
import { PageIntro } from "@/components/PageIntro";
import { PageShell } from "@/components/PageShell";

export default function DiscussionsPage() {
  return (
    <PageShell>
      <PageIntro
        eyebrow="Discussions"
        title="A future room for pressure-testing the architecture."
        body="Mock local discussion threads for now. Later, readers will be able to reply, discuss, and build around ideas without changing the core site architecture."
      />
      <DiscussionPreview />
    </PageShell>
  );
}
