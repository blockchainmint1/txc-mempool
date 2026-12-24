import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";

import appCss from "../styles.css?url";
import { SearchBar } from "@/components/explorer/SearchBar";
import { PriceTicker } from "@/components/explorer/PriceTicker";
import { SiteFooter } from "@/components/SiteFooter";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Off the chain</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The block, transaction, or address you're looking for doesn't exist on TXC.
        </p>
        <div className="mt-6 flex gap-2 justify-center">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90"
          >
            Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const message = error instanceof Error ? error.message : String(error);
  const router = useRouter();
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-xl font-semibold tracking-tight text-foreground">
          Couldn't fetch from the chain
        </h1>
        <p className="mt-2 text-sm text-muted-foreground font-mono break-all">
          {import.meta.env.DEV ? message : "Something went wrong. Please try again."}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => { router.invalidate(); reset(); }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90"
          >
            Retry
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-border bg-surface px-4 py-2 text-sm font-medium text-foreground hover:bg-surface-2"
          >
            Dashboard
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "TXC Mempool — TEXITcoin Block Explorer" },
      { name: "description", content: "Real-time TEXITcoin (TXC) block explorer, mempool visualization, fee estimator, Omni-Layer token decoder, and mining stats." },
      { name: "author", content: "TEXITcoin" },
      { property: "og:title", content: "TXC Mempool — TEXITcoin Block Explorer" },
      { property: "og:description", content: "Real-time TEXITcoin (TXC) block explorer, mempool visualization, fee estimator, Omni-Layer token decoder, and mining stats." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "TXC Mempool — TEXITcoin Block Explorer" },
      { name: "twitter:description", content: "Real-time TEXITcoin (TXC) block explorer, mempool visualization, fee estimator, Omni-Layer token decoder, and mining stats." },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Oswald:wght@500;600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function Header() {
  return (
    <header className="border-b border-border surface/80 backdrop-blur sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-4">
        <Link to="/" className="flex items-center gap-2 flex-shrink-0">
          <div className="size-7 rounded-sm bg-primary flex items-center justify-center font-display font-bold text-primary-foreground shadow-glow-red">
            T
          </div>
          <div className="font-display tracking-wide text-base hidden sm:block">
            TXC<span className="text-primary">.</span>MEMPOOL
          </div>
        </Link>
        <nav className="hidden md:flex items-center gap-1 text-sm font-medium">
          {[
            { to: "/", label: "Dashboard" },
            { to: "/mempool", label: "Mempool" },
            { to: "/blocks", label: "Blocks" },
            { to: "/mining", label: "Mining" },
            { to: "/graphs", label: "Graphs" },
            { to: "/richlist", label: "Richlist" },
            { to: "/docs", label: "API" },
            { to: "/about", label: "About" },
          ].map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: l.to === "/" }}
              className="px-3 py-1.5 rounded-sm text-muted-foreground hover:text-foreground hover:surface-2 transition-colors"
              activeProps={{ className: "px-3 py-1.5 rounded-sm text-foreground bg-surface-2" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex-1 flex justify-end items-center gap-2">
          <PriceTicker />
          <SearchBar variant="header" />
        </div>
      </div>
    </header>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <Outlet />
        </main>
        <SiteFooter />
      </div>
    </QueryClientProvider>
  );
}
