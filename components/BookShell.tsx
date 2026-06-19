import type { Book } from "@/data/site";

type BookShellProps = {
  book: Book;
};

const placeholders = [
  {
    title: "core architecture",
    body: "A placeholder for the central structure, recurring mechanisms, chapter logic, and conceptual dependencies of this book.",
  },
  {
    title: "selected excerpt",
    body: "A placeholder for a short excerpt that will later introduce the reader to the book's voice and pressure.",
  },
  {
    title: "related discussions",
    body: "A placeholder for future reader threads connected to this book's question, claims, and applications.",
  },
];

export function BookShell({ book }: BookShellProps) {
  return (
    <>
      <section className="section-shell pt-32 md:pt-40">
        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.36em] text-muted">
          book {String(book.id).padStart(2, "0")}
        </p>
        <div className="thin-rule mb-10 w-full" />
        <h1 className="max-w-5xl font-display text-[clamp(3rem,8vw,7rem)] leading-none text-ink">
          {book.title}
        </h1>
        <div className="mt-12 grid gap-6 md:grid-cols-[0.8fr_1.2fr]">
          <div className="border border-ink/10 bg-white/52 p-6 shadow-hairline backdrop-blur">
            <p className="text-xs uppercase tracking-[0.28em] text-muted">
              central question
            </p>
            <p className="mt-5 text-3xl leading-tight text-ink">{book.question}</p>
          </div>
          <div className="border border-ink/10 bg-white/52 p-6 shadow-hairline backdrop-blur">
            <p className="text-xs uppercase tracking-[0.28em] text-muted">
              function
            </p>
            <p className="mt-5 text-lg leading-8 text-graphite">{book.function}</p>
          </div>
        </div>
      </section>

      <section className="section-shell py-20 md:py-28">
        <div className="grid gap-4 md:grid-cols-3">
          {placeholders.map((placeholder) => (
            <article
              key={placeholder.title}
              className="min-h-[260px] border border-ink/10 bg-white/50 p-6 shadow-hairline backdrop-blur"
            >
              <span className="text-xs uppercase tracking-[0.28em] text-muted">
                {placeholder.title}
              </span>
              <p className="mt-8 text-sm leading-6 text-graphite">
                {placeholder.body}
              </p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
