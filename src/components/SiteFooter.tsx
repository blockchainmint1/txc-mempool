import { Link } from "@tanstack/react-router";

/**
 * Site-wide footer. Every Honest Money Ecosystem property carries the same
 * bottom row: ecosystem attribution, Terms, Privacy and the Manifesto.
 * The Manifesto is published once for the whole ecosystem at honest.money,
 * so it is linked rather than copied here.
 */

const EXPLORE = [
  { to: "/", label: "Dashboard" },
  { to: "/mempool", label: "Mempool" },
  { to: "/blocks", label: "Blocks" },
  { to: "/mining", label: "Mining" },
  { to: "/graphs", label: "Graphs" },
  { to: "/richlist", label: "Richlist" },
  { to: "/docs", label: "API docs" },
  { to: "/about", label: "About" },
] as const;

const ECOSYSTEM = [
  { href: "https://honest.money", label: "Honest Money" },
  { href: "https://texitcoin.org", label: "TEXITcoin (TXC)" },
  { href: "https://iskandernetwork.com", label: "Iskander Network (ISK)" },
  { href: "https://zerochill.com", label: "ZeroChill (ZCU)" },
  { href: "https://tokens.texitcoin.org", label: "Tokens & Omni Layer" },
  { href: "https://pool.honest.money", label: "Mining pool" },
  { href: "https://wallet.texitcoin.org", label: "Web wallet" },
  { href: "https://help.honest.money", label: "Help center" },
] as const;

const ext = { target: "_blank", rel: "noreferrer" } as const;

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-border mt-16 surface/50">
      <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-sm">
        <div className="col-span-2 md:col-span-1">
          <div className="font-display tracking-wide mb-2">
            TXC<span className="text-primary">.</span>MEMPOOL
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Live block explorer, public API and wallet backend for the TEXITcoin chain. Self-hosted
            node, indexer and Electrum service. No third parties in the data path.
          </p>
          <a
            href="https://honest.money"
            {...ext}
            className="mt-3 inline-flex items-center gap-2 rounded-sm border border-border bg-surface px-2.5 py-1.5 text-xs font-medium text-foreground hover:border-primary hover:text-primary transition-colors"
          >
            <span className="size-2 rounded-full bg-primary" aria-hidden="true" />
            Part of the honest.money ecosystem
          </a>
        </div>

        <div>
          <div className="font-display text-xs uppercase mb-2 text-muted-foreground">Explore</div>
          <ul className="space-y-1">
            {EXPLORE.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="hover:text-primary">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="font-display text-xs uppercase mb-2 text-muted-foreground">Ecosystem</div>
          <ul className="space-y-1">
            {ECOSYSTEM.map((l) => (
              <li key={l.href}>
                <a href={l.href} {...ext} className="hover:text-primary">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="font-display text-xs uppercase mb-2 text-muted-foreground">Network</div>
          <ul className="space-y-1 font-mono text-xs">
            <li>
              Consensus: <span className="text-foreground">Scrypt PoW, merge-mined</span>
            </li>
            <li>
              Block time: <span className="text-foreground">~3 min</span>
            </li>
            <li>
              P2PKH prefix: <span className="text-foreground">0x42 (T…)</span>
            </li>
            <li>
              Max supply: <span className="text-foreground">353,396,296 TXC</span>
            </li>
            <li>
              Layer 2: <span className="text-foreground">Omni Layer</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-muted-foreground">
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
            <a href="https://honest.money" {...ext} className="hover:text-primary">
              Part of the honest.money ecosystem
            </a>
            <span aria-hidden="true">·</span>
            <Link to="/terms" className="hover:text-primary">
              Terms
            </Link>
            <span aria-hidden="true">·</span>
            <Link to="/privacy" className="hover:text-primary">
              Privacy
            </Link>
            <span aria-hidden="true">·</span>
            <a href="https://honest.money/manifesto" {...ext} className="hover:text-primary">
              Manifesto
            </a>
          </div>
          <div>© {year} TEXITcoin · Mined in Texas, by individuals.</div>
        </div>
      </div>
    </footer>
  );
}
