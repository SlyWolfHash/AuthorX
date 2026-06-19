import { PageIntro } from "@/components/PageIntro";
import { PageShell } from "@/components/PageShell";

export default function ContactPage() {
  return (
    <PageShell>
      <PageIntro
        eyebrow="Contact"
        title="Contact Author X"
        body="A minimal non-functional form mockup for the first prototype."
      />
      <section className="section-shell py-20 md:py-28">
        <form className="max-w-2xl border border-ink/10 bg-white/52 p-6 shadow-hairline backdrop-blur">
          <div className="grid gap-5">
            <label className="grid gap-2 text-sm text-graphite">
              Name
              <input
                className="h-12 border border-ink/12 bg-field px-4 text-ink outline-none transition placeholder:text-muted focus:border-ink"
                name="name"
                placeholder="Your name"
                type="text"
              />
            </label>
            <label className="grid gap-2 text-sm text-graphite">
              Email
              <input
                className="h-12 border border-ink/12 bg-field px-4 text-ink outline-none transition placeholder:text-muted focus:border-ink"
                name="email"
                placeholder="you@example.com"
                type="email"
              />
            </label>
            <label className="grid gap-2 text-sm text-graphite">
              Message
              <textarea
                className="min-h-40 resize-none border border-ink/12 bg-field p-4 text-ink outline-none transition placeholder:text-muted focus:border-ink"
                name="message"
                placeholder="Write a message"
              />
            </label>
            <button
              className="mt-2 h-12 border border-ink bg-ink px-5 text-sm text-white transition hover:bg-field hover:text-ink"
              type="button"
            >
              Submit
            </button>
          </div>
        </form>
      </section>
    </PageShell>
  );
}
