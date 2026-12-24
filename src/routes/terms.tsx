import { createFileRoute } from "@tanstack/react-router";
import { LegalPage, Section } from "@/components/LegalPage";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Use — TXC Mempool" },
      {
        name: "description",
        content: "Terms for using the TXC Mempool explorer, public API and wallet backend.",
      },
      { property: "og:title", content: "Terms of Use — TXC Mempool" },
      {
        property: "og:description",
        content: "Terms for using the TXC Mempool explorer, public API and wallet backend.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TermsPage,
});

const ul = "list-disc pl-6 space-y-1";

function TermsPage() {
  return (
    <LegalPage
      title="Terms of Use"
      updated="December 2026"
      intro={
        <>
          These terms cover the TXC Mempool website at mempool.texitcoin.org, the public API at
          api.mempool.texitcoin.org, and the Electrum wallet endpoints we operate for the TEXITcoin
          network (together, the "Service"). By using the Service you agree to them. If you do not
          agree, do not use the Service.
        </>
      }
    >
      <Section title="1. What the Service is">
        <p>
          TXC Mempool is a block explorer. It reads the public TEXITcoin blockchain from our own
          full node and presents blocks, transactions, addresses, mempool activity, fee estimates,
          mining statistics and Omni Layer token data. It also relays signed transactions to the
          network on request and serves wallet applications over the Electrum protocol.
        </p>
        <p>
          The Service is informational. Nothing on it is financial, investment, legal or tax advice,
          and nothing on it is an offer to buy or sell any asset. Market prices shown are indicative
          and come from third-party sources.
        </p>
      </Section>

      <Section title="2. Accuracy and availability">
        <p>
          We work to keep the Service accurate and online, but blockchains reorganise, nodes fall
          behind, and software has bugs. Data may be delayed, incomplete or wrong. Confirmations,
          balances and fee estimates shown here are not a substitute for your own node or wallet.
          Always verify before relying on a figure.
        </p>
        <p>
          We may change, suspend or discontinue any part of the Service at any time, including API
          endpoints, response formats and rate limits, with or without notice.
        </p>
      </Section>

      <Section title="3. Public API fair use">
        <p>The public API is free to use without a key. In return we ask that you:</p>
        <ul className={ul}>
          <li>Cache responses and respect the cache headers we send.</li>
          <li>
            Stay within the rate limits enforced at our edge; sustained or abusive traffic may be
            blocked.
          </li>
          <li>Do not scrape the website when the API provides the same data.</li>
          <li>
            Identify your application in a{" "}
            <code className="font-mono text-foreground">User-Agent</code> header where possible.
          </li>
          <li>Do not attempt to disrupt, overload or probe the Service or the node behind it.</li>
        </ul>
        <p>
          Compatibility paths exist for Esplora and mempool.space style clients. We try to keep them
          stable, but they are provided as-is.
        </p>
      </Section>

      <Section title="4. Broadcasting transactions">
        <p>
          When you submit a transaction through the Service, we relay it to the TEXITcoin network
          exactly as received. We cannot cancel, reverse or modify a transaction once relayed.
          Blockchain transactions are final. You are responsible for the contents of anything you
          broadcast, including fees, destinations and amounts.
        </p>
      </Section>

      <Section title="5. Wallet endpoints">
        <p>
          The Electrum-protocol endpoints exist to serve TEXITcoin wallet applications. They return
          public chain data for the addresses a wallet asks about. They never receive or store
          private keys or seed phrases, and we will never ask for them. Connections, batch sizes and
          request rates are limited to protect the shared node; a wallet that exceeds those limits
          receives an error and may be disconnected.
        </p>
      </Section>

      <Section title="6. Third-party links and services">
        <p>
          The Service links to other Honest Money Ecosystem properties and to third-party sites.
          Those sites have their own terms and policies. We are not responsible for their content or
          availability. Ecosystem-wide terms are published at honest.money/terms.
        </p>
      </Section>

      <Section title="7. Intellectual property">
        <p>
          Blockchain data is public and belongs to no one. You may link to any page and share brief
          excerpts of the Service with attribution. The TEXITcoin and Honest Money names and marks
          belong to their respective owners and may not be used to imply endorsement without written
          permission. Source code for the Service is published on GitHub under the terms stated in
          that repository.
        </p>
      </Section>

      <Section title="8. No warranty; limitation of liability">
        <p>
          The Service is provided "as is" and "as available", without warranties of any kind,
          express or implied, including fitness for a particular purpose and non-infringement. To
          the fullest extent permitted by law, the operators of the Service are not liable for any
          loss or damage, including lost funds, arising from your use of or reliance on the Service,
          from delayed or incorrect data, or from any transaction you broadcast through it.
        </p>
      </Section>

      <Section title="9. Changes to these terms">
        <p>
          We may update these terms from time to time. The date at the top shows the current
          version. Continued use of the Service after a change means you accept the new terms.
        </p>
      </Section>

      <Section title="10. Contact">
        <p>
          Questions about these terms, or a security concern, go to{" "}
          <a href="mailto:hello@texitcoin.org" className="text-primary hover:underline">
            hello@texitcoin.org
          </a>
          . Please do not post credentials or sensitive details in public issues.
        </p>
      </Section>
    </LegalPage>
  );
}
