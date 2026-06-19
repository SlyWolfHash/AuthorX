"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navItems, orderedBooks } from "@/data/site";

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <motion.header
      className="fixed left-0 right-0 top-0 z-50 border-b border-ink/10 bg-field/78 backdrop-blur-xl"
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <nav className="section-shell flex min-h-16 items-center justify-between gap-4 py-3">
        <Link
          href="/"
          className="shrink-0 text-sm font-semibold tracking-[0.24em] text-ink"
        >
          AUTHOR X
        </Link>
        <div className="flex items-center gap-1 overflow-x-auto">
          {navItems.map((item) => (
            item.label === "Books" ? (
              <div key={item.href} className="group relative shrink-0">
                <Link
                  href={item.href}
                  className={`rounded-full px-4 py-2 text-sm transition hover:bg-ink hover:text-white ${
                    pathname.startsWith("/books") ? "bg-ink text-white" : "text-graphite"
                  }`}
                >
                  {item.label}
                </Link>
                <div className="pointer-events-none absolute right-0 top-9 hidden w-80 translate-y-2 border border-ink/10 bg-field/95 p-2 opacity-0 shadow-soft-depth backdrop-blur-xl transition group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:translate-y-0 group-focus-within:opacity-100 md:block">
                  <Link
                    href="/books"
                    className="block border-b border-ink/10 px-4 py-3 text-sm font-semibold text-ink transition hover:bg-white"
                  >
                    Books index
                  </Link>
                  {orderedBooks.map((book) => (
                    <Link
                      key={book.slug}
                      href={`/books/${book.slug}`}
                      className="block px-4 py-3 text-sm leading-5 text-graphite transition hover:bg-white hover:text-ink"
                    >
                      {book.title}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className={`shrink-0 rounded-full px-4 py-2 text-sm transition hover:bg-ink hover:text-white ${
                  pathname === item.href ? "bg-ink text-white" : "text-graphite"
                }`}
              >
                {item.label}
              </Link>
            )
          ))}
        </div>
      </nav>
    </motion.header>
  );
}
