import { createFileRoute } from "@tanstack/react-router";
import { LegalPage, Section } from "@/components/LegalPage";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — TXC Mempool" },
      {
        name: "description",
        content: "What TXC Mempool collects, what it does not, and how chain data is handled.",
      },
      { property: "og:title", content: "Privacy Policy — TXC Mempool" },
      {
        property: "og:description",
        content: "What TXC Mempool collects, what it does not, and how chain data is handled.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PrivacyPage,
});

const ul = "list-disc pl-6 space-y-1";

function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="December 2026"
      intro={
        <>
          TXC Mempool is a block explorer, not a platform. There are no accounts, no sign-up, no
          tracking pixels and no advertising. This page explains the little we do collect, why, and
          what happens to it.
        </>
      }
    >
      <Section title="1. What we do not collect">
        <ul className={ul}>
          <li>No accounts, passwords or profiles. You never log in to this site.</li>
          <li>
            No private keys, seed phrases or wallet secrets. We never ask for them and our software
            never receives them.
          </li>
          <li>
            No analytics or advertising scripts. We set no cookies and store nothing in your
            browser.
          </li>
          <li>We do not sell, rent or trade any data.</li>
        </ul>
      </Section>

      <Section title="2. What our servers see">
        <p>
          Like any website, our servers and our hosting providers record standard connection logs
          when you load a page, call the API or connect a wallet: your IP address, the time, the URL
          or protocol method requested, bytes transferred, and your browser or client identifier. We
          use these logs to keep the Service running, to find and fix faults, and to detect and
          block abuse such as excessive request rates. Logs are retained for a short period for
          those purposes and are not combined with other data to identify you.
        </p>
        <p>
          Because the Service is about public blockchain data, the addresses, transaction IDs and
          block hashes you look up appear in request URLs and therefore in those logs. If you prefer
          that your interest in a particular address not be recorded anywhere, run your own node and
          explorer; the software is open source.
        </p>
      </Section>

      <Section title="3. Wallet connections">
        <p>
          TEXITcoin wallet apps connect to our Electrum-protocol endpoints and ask about the
          addresses they manage, by script hash. Our wallet service sees your IP address, the client
          name your wallet reports, and the addresses it queries. It logs connection events and
          per-method counts for health monitoring. It does not store a history of which IP asked
          about which address beyond short-lived service logs.
        </p>
      </Section>

      <Section title="4. Third parties involved in serving the site">
        <ul className={ul}>
          <li>
            <strong className="text-foreground">Hosting.</strong> The website is served from
            Cloudflare's edge network and the chain API and wallet service run on our own servers at
            Amazon Web Services. Both providers process connection data under their own privacy
            terms.
          </li>
          <li>
            <strong className="text-foreground">Fonts.</strong> Page typography loads from Google
            Fonts, so your browser makes a request to Google's font servers when a page renders.
            Google may log that request.
          </li>
          <li>
            <strong className="text-foreground">Market data.</strong> USD prices are fetched by our
            server from CoinMarketCap and mining statistics from the Honest Money mining pool. Those
            requests are made by our server, not your browser, and carry no information about you.
          </li>
        </ul>
        <p>
          We do not currently load the honest.money referral or help-desk scripts on this site. If
          that changes, this policy will say so and describe what those scripts do.
        </p>
      </Section>

      <Section title="5. Blockchain data">
        <p>
          Everything the explorer shows comes from the public TEXITcoin blockchain. It is replicated
          on every node in the network and cannot be edited or deleted by us or anyone else. We do
          not link addresses to real-world identities. If a page shows information about an address
          you control, that is because the network makes it public, and the Service cannot remove
          it.
        </p>
      </Section>

      <Section title="6. Children">
        <p>
          The Service is not directed at children and we do not knowingly collect information from
          anyone under 13.
        </p>
      </Section>

      <Section title="7. Your choices and rights">
        <p>
          Since we hold no account data, there is nothing to export, correct or delete beyond the
          short-lived server logs described above. Depending on where you live you may have legal
          rights regarding that data; to exercise them, or for any privacy question, contact{" "}
          <a href="mailto:hello@texitcoin.org" className="text-primary hover:underline">
            hello@texitcoin.org
          </a>
          .
        </p>
      </Section>

      <Section title="8. Changes">
        <p>
          We will update this page if what we collect changes. The date at the top shows the current
          version.
        </p>
      </Section>
    </LegalPage>
  );
}
