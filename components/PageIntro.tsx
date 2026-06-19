type PageIntroProps = {
  eyebrow: string;
  title: string;
  body?: string;
};

export function PageIntro({ eyebrow, title, body }: PageIntroProps) {
  return (
    <section className="section-shell pt-32 md:pt-40">
      <p className="mb-5 text-xs font-semibold uppercase tracking-[0.36em] text-muted">
        {eyebrow}
      </p>
      <div className="thin-rule mb-10 w-full" />
      <h1 className="max-w-5xl font-display text-[clamp(3rem,8vw,7rem)] leading-none text-ink">
        {title}
      </h1>
      {body ? (
        <p className="mt-8 max-w-2xl text-lg leading-8 text-graphite">{body}</p>
      ) : null}
    </section>
  );
}
