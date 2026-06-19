import { MotionSection } from "@/components/MotionSection";

export function Footer() {
  return (
    <MotionSection className="pb-10 pt-24 md:pt-32">
      <footer className="section-shell border-t border-ink/12 pt-10">
        <div className="mb-20 max-w-5xl">
          <p className="font-display text-[clamp(3rem,8vw,8rem)] leading-none text-ink">
            This is not a library.
            <br />
            It is a lens being built.
          </p>
        </div>
        <div className="flex flex-col justify-between gap-4 text-sm text-muted md:flex-row md:items-center">
          <p className="font-semibold tracking-[0.24em] text-ink">AUTHOR X</p>
          <p>No personal bio. No social clutter. The architecture remains.</p>
        </div>
      </footer>
    </MotionSection>
  );
}
