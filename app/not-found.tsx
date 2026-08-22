import Link from "next/link";
import { PageShell } from "@/components/chrome/PageShell";

export default function NotFound() {
  return (
    <PageShell variant="panel" width="narrow">
      <div className="eyebrow">404</div>
      <h1 className="mt-2 text-[clamp(26px,3.4vw,36px)] font-bold leading-tight tracking-[-0.03em] text-fg">
        Nothing here
      </h1>
      <p className="mt-4 max-w-[62ch] text-[14px] leading-relaxed text-fg-muted">
        This page does not exist, or it is not published yet. PQC Arena publishes its criteria before
        its verdicts, so some surfaces named in the methodology are deliberately not live.
      </p>
      <div className="mt-6 flex flex-wrap gap-2">
        <Link
          href="/criteria"
          className="inline-flex h-10 items-center rounded border border-accent bg-accent/10 px-4 text-[13.5px] font-bold text-fg transition-colors hover:bg-accent/20"
        >
          The criteria
        </Link>
        <Link
          href="/"
          className="inline-flex h-10 items-center rounded border border-border px-4 text-[13.5px] font-semibold text-fg-muted transition-colors hover:border-border-strong hover:text-fg"
        >
          Overview
        </Link>
      </div>
    </PageShell>
  );
}
