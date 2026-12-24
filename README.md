<div align="center">

# TXC Mempool

### TEXITcoin, in clear view.

A fast, self-hosted block explorer, public API, and wallet-data layer for the TEXITcoin blockchain — with first-class Omni Layer token support.

[**Open the explorer**](https://mempool.texitcoin.org) · [**API documentation**](https://mempool.texitcoin.org/docs) · [**About the project**](https://mempool.texitcoin.org/about)

[![Live explorer](https://img.shields.io/badge/explorer-live-f97316?style=for-the-badge)](https://mempool.texitcoin.org)
[![Public API](https://img.shields.io/badge/public%20API-no%20key%20required-16a34a?style=for-the-badge)](https://mempool.texitcoin.org/docs)
[![Chain data](https://img.shields.io/badge/chain%20data-self--hosted-0f172a?style=for-the-badge)](https://mempool.texitcoin.org/about)
[![Honest Money](https://img.shields.io/badge/part%20of-Honest%20Money-ca8a04?style=for-the-badge)](https://honest.money)

</div>

---

## Why TXC Mempool?

TEXITcoin deserves more than a generic explorer with a new logo. TXC Mempool combines the familiar, visual experience of a modern mempool explorer with infrastructure purpose-built for TXC and its Omni Layer tokens.

The chain data path runs on our own full node, indexer, and wallet protocol service. There is no third-party block-explorer backend between visitors and the chain.

### What you can do

| Area                      | Included                                                                                                                            |
| ------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| **Live mempool**          | Projected blocks, fee buckets, recent transactions, recommended fees, and live updates with polling fallback.                       |
| **Blocks & transactions** | Search by block, transaction, or address; inspect inputs, outputs, confirmations, raw hex, outspends, and visual transaction flows. |
| **Network intelligence**  | Difficulty and hashrate charts, per-block block times, mining-pool share, retarget progress, and network statistics.                |
| **Addresses & markets**   | Confirmed and pending balances, transaction history, UTXOs, balance history, rich list, circulating supply, and USD values.         |
| **Omni Layer tokens**     | Address token balances, token holders and history, scanner status, and decoded transactions — including Send to Many.               |
| **Developer API**         | Public REST and WebSocket interfaces, Esplora-compatible paths, transaction broadcast, and TXC-specific endpoints.                  |
| **Mobile wallet support** | A bounded Electrum-protocol service backed by the same node and index, built for the existing TXC Wallet apps.                      |
| **Production operations** | Health canaries, resource limits, reorg handling, backups, certificate renewal, and Telegram service alerts.                        |

## Explore

- **[Explorer](https://mempool.texitcoin.org)** — live network dashboard.
- **[Blocks](https://mempool.texitcoin.org/blocks)** — recently confirmed blocks.
- **[Graphs](https://mempool.texitcoin.org/graphs)** — block-time, fee, and network visualizations.
- **[Mining](https://mempool.texitcoin.org/mining)** — mining rewards, hashrate, difficulty, and pool share.
- **[Rich list](https://mempool.texitcoin.org/richlist)** — top confirmed TXC balances.
- **[API docs](https://mempool.texitcoin.org/docs)** — copy-ready REST and WebSocket examples.

## Public API

The public REST API is available at:

```text
https://api.mempool.texitcoin.org/api
```

Most routes are also available through the explorer origin at `https://mempool.texitcoin.org/api`. Public chain endpoints do not require an API key. Please cache responses where practical and respect edge rate limits.

### Try it

```bash
# Latest block height
curl https://api.mempool.texitcoin.org/api/blocks/tip/height

# Current fee recommendations
curl https://api.mempool.texitcoin.org/api/v1/fees/recommended

# One week of chain-derived hashrate history
curl "https://api.mempool.texitcoin.org/api/v1/mining/hashrate?window=1w"

# Network supply
curl https://api.mempool.texitcoin.org/api/v1/supply
```

### Endpoint families

| Family         | Examples                                                                                        |
| -------------- | ----------------------------------------------------------------------------------------------- |
| Blocks         | `/blocks/tip/height`, `/blocks`, `/block/:hash`, `/block-height/:height`                        |
| Transactions   | `/tx/:txid`, `/tx/:txid/hex`, `/tx/:txid/outspends`, `POST /tx`                                 |
| Addresses      | `/address/:addr`, `/address/:addr/txs`, `/address/:addr/utxo`, `/address/:addr/balance-history` |
| Tokens         | `/v1/address/:addr/tokens`, `/v1/address/:addr/token-txs`, `/v1/omni/tx/:txid`                  |
| Mempool & fees | `/mempool`, `/mempool/recent`, `/fees/recommended`, `/fees/mempool-blocks`                      |
| Mining         | `/v1/mining/hashrate`, `/v1/mining/pools/1w`, `/v1/difficulty-adjustment`                       |
| TXC extras     | `/v1/price`, `/v1/supply`, `/v1/richlist`, `/v1/block-times`                                    |

Both `/api/...` and `/api/v1/...` compatibility paths are supported for the core explorer and wallet routes. See the **[complete API reference](https://mempool.texitcoin.org/docs)** for parameters, response shapes, examples, and WebSocket subscriptions.

## How it fits together

```text
                         Visitors and developers
                                  |
                    +-------------+--------------+
                    |                            |
           TXC Mempool website             Public REST API
       React 19 + TanStack Start             + live updates
                    |                            |
                    +-------------+--------------+
                                  |
                             Nginx + TLS
                                  |
                    +-------------+--------------+
                    |                            |
             TXC address indexer           Electrum shim
          SQLite + Omni accounting        TXC Wallet protocol
                    |                            |
                    +-------------+--------------+
                                  |
                       texitcoind full node
                     TEXITcoin source of truth
```

The website is built with React 19, TanStack Start, TypeScript, Tailwind CSS, and Vite. It is self-hosted: a Docker-built Node server on our own AWS host, behind a shared Caddy proxy, managed with the [selfhost toolkit](https://github.com/blockchainmint1/selfhost). The indexer and wallet protocol endpoint run on a separate AWS host and are not part of the website's process. See [Deploying the website](#deploying-the-website).

Chain and wallet history come from our own infrastructure. USD market quotes are the deliberate exception: when configured, they use CoinMarketCap with short-lived caching and stale-data fallback.

## Run the website locally

### Prerequisites

- [Git](https://git-scm.com/downloads)
- [Bun](https://bun.sh/docs/installation)
- A current web browser

Clone this repository using the URL from GitHub's **Code** button, then run:

```bash
git clone <repository-url>
cd <repository-directory>
bun install
bun run dev
```

Open the local address printed in your terminal. The explorer reads public chain data from the configured TXC API, so a local node is not required for frontend development.

### Useful commands

```bash
bun run dev       # Start the development server
bun run build     # Create a production build
bun run lint      # Check the codebase
bun run format    # Format project files with Prettier
```

### Optional website configuration

| Variable                 | Purpose                                                                                              |
| ------------------------ | ---------------------------------------------------------------------------------------------------- |
| `CMC_API_KEY`            | Enables live TXC market quotes from CoinMarketCap. Without it, market-price data may be unavailable. |
| `TELEGRAM_BOT_TOKEN`     | Bot credential used only by the optional Telegram notification relay.                                |
| `TELEGRAM_NOTIFY_SECRET` | Shared secret that authorizes requests to that relay.                                                |

Never expose private credentials through `VITE_*` variables or browser code.

## Self-hosted infrastructure

The production services live in [`infra/txc-stack`](./infra/txc-stack/).

| Service        | Responsibility                                                                             |
| -------------- | ------------------------------------------------------------------------------------------ |
| `texitcoind`   | Host-installed full node and authoritative chain source.                                   |
| `txc-indexer`  | Blocks, addresses, transactions, balances, UTXOs, network statistics, and Omni accounting. |
| `txc-electrum` | TCP/TLS Electrum compatibility for existing TXC Wallet applications.                       |
| `txc-nginx`    | TLS termination, API routing, compatibility paths, and CORS.                               |
| `txc-certbot`  | Certificate issuance and renewal.                                                          |

The stack includes scripts for setup, deployment, backups, health checks, monitoring, node tuning, and isolated safeguard updates. Read the service documentation and runbook before changing production:

- [Stack overview](./infra/txc-stack/README.md)
- [Indexer](./infra/txc-stack/indexer/README.md)
- [Electrum shim](./infra/txc-stack/electrum-shim/README.md)
- [Electrum migration runbook](./infra/txc-stack/ELECTRUM_MIGRATION_RUNBOOK.md)

> **Production note:** infrastructure updates and website publishing are separate steps. Merging to `main` publishes nothing by itself; the website host and the API host are each updated by hand as described below and in the stack runbook.

## Deploying the website

The website runs on the utilities host as one app of the [selfhost toolkit](https://github.com/blockchainmint1/selfhost), alongside other Honest Money sites. The toolkit builds this repository into a plain Node server image (`NITRO_PRESET=node-server`, Bun install with a frozen lockfile) and routes the domain through the shared Caddy proxy.

Changes must be merged to `main` and have passed the independent review before they are deployed. Then, on the host:

```bash
# 1. Inspect: which app serves the domain, which checkout, which branch, how far behind main
cd ~/selfhost && ENV=$(grep -l '^DOMAIN=mempool.texitcoin.org' apps/*/.env) \
  && APP=$(basename "$(dirname "$ENV")") && SRC=$(grep '^APP_SRC=' "$ENV" | cut -d= -f2-) \
  && echo "app=$APP src=$SRC" && git -C "$SRC" fetch -q origin && git -C "$SRC" status -sb | head -1 \
  && git -C "$SRC" log --oneline -1

# 2. Deploy: fast-forward the checkout, rebuild the image, swap the container, reload the proxy
git -C "$SRC" pull --ff-only && bin/up "$APP" && bin/status

# 3. Verify
curl -s https://mempool.texitcoin.org/terms | grep -o 'Terms of Use' | head -1
```

Notes:

- `bin/up` validates the proxy configuration before applying it, so a bad route cannot take the other sites down. The old container keeps serving until the new one is healthy.
- The build uses `bun install --frozen-lockfile`, so `bun.lock` must match `package.json` on `main`.
- The explorer has no database, so `bin/migrate` is not needed.
- Do not edit `apps/<app>/.env`, `app.env`, `shared.env` or the generated Caddy site files by hand. Server-side secrets are entered with `bin/secret <app> NAME`. If a change reads a new environment variable, `bin/secret <app> --scan <checkout>` lists every name the code reads and whether it is set.
- The API host (`infra/txc-stack`) is deployed separately with `scripts/deploy.sh`.

## Project map

```text
src/
├── components/        Explorer, address, token, chart, and UI components
├── hooks/             Shared browser hooks
├── lib/               API clients, formatting, network logic, and documentation data
└── routes/            TanStack file-based pages and public HTTP routes

infra/txc-stack/
├── indexer/           Node/TypeScript chain and Omni indexer
├── electrum-shim/     Wallet-compatible Electrum protocol service
├── nginx/             TLS and API routing configuration
├── scripts/           Deployment, monitoring, backup, and health tooling
└── docker-compose.yml Production service definitions
```

## Part of the Honest Money ecosystem

<div align="center">

### *"Money should be honest."*

**[Honest Money](https://honest.money)** · Est. 2008 · Mined in Texas

</div>

The **Honest Money Ecosystem (HME)** is the umbrella for our networks, coins, tools, apps, dapps and services. The conviction is simple: money is a receipt for work performed, and it should not be quietly devalued. TXC Mempool is one of the ecosystem's tools, and every HME property carries the same footer: ecosystem attribution, Terms, Privacy and the **[Manifesto](https://honest.money/manifesto)**.

### Ecosystem coins

| Coin                                     | What it is                                                                                                                                                           | Build                                                                                   |
| ---------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| **TXC** · [TEXITcoin](https://texitcoin.org)            | Layer-1 proof-of-work currency. Scrypt, merge-mined with Litecoin and Dogecoin, 3-minute blocks, hard cap of 353,396,296 TXC, zero premine. Omni Layer tokens on top. | [texitcoin.org/build](https://texitcoin.org/build)                                      |
| **ISK** · [Iskander Network](https://iskandernetwork.com) | A Wyoming DUNA mining ISK, TXC and the rest of the ecosystem. Same codebase and conventions as TXC; its BIP44 coin type is `969696` where TXC uses `696969`.          | [iskandernetwork.com](https://iskandernetwork.com) · [TXC/ISK explorer](https://explorer.texitcoin.org) |
| **ZCU** · [ZeroChill](https://zerochill.com)            | EVM-compatible Layer 1 powering the Zero Chill gaming ecosystem. Scrypt AuxPoW merged mining, chain ID `90031273`. "The blockchain built for play."                   | [zerochill.com/build](https://zerochill.com/build) · [ZCU mempool](https://mempool.zerochill.com) |

### Family of tools

| Tool                                                     | What it provides                                                    |
| -------------------------------------------------------- | ------------------------------------------------------------------- |
| [TXC Mempool](https://mempool.texitcoin.org)             | This explorer, its public chain API and the TXC wallet backend.     |
| [TXC Explorer](https://explorer.texitcoin.org)           | Classic block explorer for the TXC and ISK chains.                  |
| [Tokens](https://tokens.texitcoin.org)                   | Omni Layer token registry, issuance and balances.                   |
| [Web Wallet](https://wallet.texitcoin.org)               | Non-custodial browser wallet for TXC and ISK.                       |
| [Honest Money Wallet](https://mobile.honest.money)       | Mobile wallet for the ecosystem.                                    |
| [EVM Wallet](https://evm.honest.money)                   | Wallet for ZCU and other EVM assets.                                |
| [HME Swap](https://swap.honest.money)                    | Swap between ecosystem assets.                                      |
| [wTXC](https://wtxc.texitcoin.org)                       | Wrapped TXC on Ethereum: wrap and unwrap.                           |
| [Vote](https://vote.texitcoin.org)                       | On-chain governance.                                                |
| [Mining Pool](https://pool.honest.money)                 | Scrypt pool for the ecosystem coins.                                |
| [Node Spinner](https://spinner.texitcoin.org)            | Guided TXC full-node installer.                                     |
| [Seed Builder](https://words.honest.money)               | Build and check 24-word seeds offline.                              |
| [Help Center](https://help.honest.money)                 | Support for every ecosystem property.                               |
| [Ecosystem API](https://honest.money/api)                | Sign-in, wallet linking, calendar, news, mailing-list and referral integration for participating sites. |

Projects in the wider ecosystem include [NectarPay](https://nectar-pay.com), [Imagine Nation](https://imaginenation.com), [Crypto U](https://cryptou.ai), [streamTXC](https://streamtxc.com), [CryptoPOP](https://cryptopop.org), [Fair.money](https://fair.money), [Digital Downtown](https://digitaldowntown.com), [Blockchain Mint](https://blockchainmint.com), [File Fingerprint](https://filefingerprint.com), [mineTXC](https://minetxc.com) and the [Texas Stable Dollar](https://tsd.honest.money). The full list lives at **[honest.money](https://honest.money)**.

New ecosystem integrators should start with the current guidance at **[honest.money/api](https://honest.money/api)** rather than copying credentials or integration assumptions from an older project.

### Policies

[Terms of Use](https://mempool.texitcoin.org/terms) · [Privacy Policy](https://mempool.texitcoin.org/privacy) · [Manifesto](https://honest.money/manifesto)

## Contributing

Contributions that improve clarity, compatibility, reliability, and self-hosted infrastructure are welcome.

1. Fork the repository and create a focused branch.
2. Keep changes scoped and preserve existing API and wallet compatibility.
3. Run the relevant build, lint, and offline service tests.
4. Describe user-visible changes and any deployment steps in your pull request.
5. Never commit private keys, RPC passwords, bot tokens, certificates, or production `.env` files.

This is a live production service. Changes must receive the required independent security review before publication.

For security concerns, avoid posting sensitive details or credentials in a public issue. Contact **[hello@texitcoin.org](mailto:hello@texitcoin.org)**.

## History

The website began as a Lovable project and still uses Lovable's Vite configuration package for its build. It is no longer hosted or published by Lovable; development is ordinary Git-based work on this repository, and publishing is the manual deploy described above.

---

<div align="center">

**Explore the chain. Build on honest money.**

[Explorer](https://mempool.texitcoin.org) · [API](https://mempool.texitcoin.org/docs) · [TEXITcoin](https://texitcoin.org) · [Iskander Network](https://iskandernetwork.com) · [ZeroChill](https://zerochill.com) · [Honest Money](https://honest.money)

Part of the [honest.money](https://honest.money) ecosystem · [Terms](https://mempool.texitcoin.org/terms) · [Privacy](https://mempool.texitcoin.org/privacy) · [Manifesto](https://honest.money/manifesto)

</div>
