import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { PageShell } from "@/components/PageShell";
import { orderedBooks } from "@/data/site";

export default function BooksPage() {
  return (
    <PageShell>
      <PageIntro
        eyebrow="Books"
        title="Six books, one conceptual architecture."
        body="No covers yet. This index is only the route structure and a clean view of each book's question and function."
      />
      <section className="section-shell py-20 md:py-28">
        <div className="grid gap-4 md:grid-cols-2">
          {orderedBooks.map((book) => (
            <Link
              key={book.slug}
              href={`/books/${book.slug}`}
              className="group min-h-[280px] border border-ink/10 bg-white/52 p-6 shadow-hairline backdrop-blur transition hover:-translate-y-1 hover:border-ink/35 hover:bg-white"
            >
              <div className="mb-12 flex items-center justify-between text-xs text-muted">
                <span>book {String(book.id).padStart(2, "0")}</span>
                <span className="transition group-hover:text-ink">open</span>
              </div>
              <h2 className="max-w-xl text-3xl leading-tight text-ink">{book.title}</h2>
              <p className="mt-5 text-sm font-semibold text-graphite">
                {book.question}
              </p>
              <p className="mt-5 text-sm leading-6 text-muted">{book.function}</p>
            </Link>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
