import { notFound } from "next/navigation";
import { BookShell } from "@/components/BookShell";
import { PageShell } from "@/components/PageShell";
import { books } from "@/data/site";

type BookPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return books
    .filter((book) => book.slug !== "divine-origin")
    .map((book) => ({
      slug: book.slug,
    }));
}

export async function generateMetadata({ params }: BookPageProps) {
  const { slug } = await params;
  const book = books.find((item) => item.slug === slug);

  return {
    title: book ? `${book.title} | Author X` : "Book | Author X",
  };
}

export default async function BookPage({ params }: BookPageProps) {
  const { slug } = await params;
  const book = books.find((item) => item.slug === slug);

  if (!book) {
    notFound();
  }

  return (
    <PageShell>
      <BookShell book={book} />
    </PageShell>
  );
}
