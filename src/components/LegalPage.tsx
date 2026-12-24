import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

/** Shared layout for the Terms and Privacy pages. */
export function LegalPage({
  title,
  updated,
  intro,
  children,
}: {
  title: string;
  updated: string;
  intro: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="font-display text-4xl mb-2">{title}</h1>
      <p className="text-xs font-mono text-muted-foreground mb-6">Last updated · {updated}</p>
      <p className="text-muted-foreground leading-relaxed">{intro}</p>
      <div className="legal space-y-2">{children}</div>
      <p className="mt-10 text-sm text-muted-foreground">
        TXC Mempool is part of the{" "}
        <a
          href="https://honest.money"
          target="_blank"
          rel="noreferrer"
          className="text-primary hover:underline"
        >
          Honest Money Ecosystem
        </a>
        . Ecosystem-wide policies live at{" "}
        <a
          href="https://honest.money/terms"
          target="_blank"
          rel="noreferrer"
          className="text-primary hover:underline"
        >
          honest.money/terms
        </a>{" "}
        and{" "}
        <a
          href="https://honest.money/privacy"
          target="_blank"
          rel="noreferrer"
          className="text-primary hover:underline"
        >
          honest.money/privacy
        </a>
        .
      </p>
      <div className="mt-6">
        <Link
          to="/"
          className="inline-flex items-center rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90"
        >
          ← Back to dashboard
        </Link>
      </div>
    </div>
  );
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="font-display text-2xl mt-8 mb-3">{title}</h2>
      <div className="space-y-3 text-muted-foreground leading-relaxed text-[15px]">{children}</div>
    </section>
  );
}
