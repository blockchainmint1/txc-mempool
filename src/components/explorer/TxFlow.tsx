import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";
import { satsToTxc, shortHash, formatOmniAmount } from "@/lib/txc/format";
import { decodeOpReturn, omniLabel, isOpReturn, type OmniMessage } from "@/lib/txc/omni";
import type { Tx, TxVin, TxVout } from "@/lib/txc/esplora";
import { useOmniProperties, type OmniProperty, type OmniPropertyMap, type OmniRegistryStatus } from "@/hooks/use-omni-properties";

function DetailRow({ label, value, mono = true }: { label: string; value: React.ReactNode; mono?: boolean }) {
  return (
    <div className="grid grid-cols-[110px_1fr] gap-2 items-start py-1 border-b border-border/40 last:border-0">
      <div className="text-[10px] uppercase tracking-wide text-muted-foreground pt-0.5">{label}</div>
      <div className={`text-[11px] ${mono ? "font-mono" : ""} break-all`}>{value}</div>
    </div>
  );
}

function ScriptAsm({ asm }: { asm?: string }) {
  if (!asm) return <span className="text-muted-foreground">—</span>;
  const tokens = asm.split(/\s+/);
  return (
    <div className="leading-5">
      {tokens.map((t, i) => {
        const isOp = t.startsWith("OP_");
        return (
          <span key={i} className={isOp ? "text-warning" : "text-foreground/80"}>
            {t}
            {i < tokens.length - 1 ? " " : ""}
          </span>
        );
      })}
    </div>
  );
}

function VinRow({ v, index }: { v: TxVin; index: number }) {
  const [open, setOpen] = useState(false);
  const isCb = v.is_coinbase;
  const addr = v.prevout?.scriptpubkey_address;

  return (
    <div id={`vin-${index}`} className="surface-2 rounded border border-border overflow-hidden scroll-mt-24 transition-shadow">
      <div className="px-3 py-2 flex items-center justify-between gap-3">
        <div className="min-w-0 flex-1">
          {isCb ? (
            <>
              <span className="text-[10px] uppercase font-semibold text-warning">Coinbase</span>
              <span className="ml-2 font-mono text-xs text-muted-foreground">newly minted</span>
            </>
          ) : addr ? (
            <Link
              to="/address/$addr"
              params={{ addr }}
              className="font-mono text-xs hover:text-primary truncate block"
            >
              {addr}
            </Link>
          ) : (
            <span className="font-mono text-xs text-muted-foreground">
              {v.prevout?.scriptpubkey_type ?? "unknown script"}
            </span>
          )}
          {!isCb && (
            <Link
              to="/tx/$txid"
              params={{ txid: v.txid }}
              className="font-mono text-[10px] text-muted-foreground hover:text-accent"
            >
              ← {shortHash(v.txid, 6, 6)}:{v.vout}
            </Link>
          )}
        </div>
        <div className="font-mono text-xs flex-shrink-0">
          {satsToTxc(v.prevout?.value ?? 0)} TXC
        </div>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="text-[10px] uppercase tracking-wide text-accent hover:text-primary flex items-center gap-1 flex-shrink-0"
          aria-expanded={open}
        >
          Details
          <ChevronDown
            className={`w-3 h-3 transition-transform ${open ? "rotate-180" : ""}`}
          />
        </button>
      </div>
      {open && (
        <div className="px-3 py-2 border-t border-border/60 bg-background/40">
          <DetailRow label="Index" value={`#${index}`} />
          {!isCb && v.prevout?.scriptpubkey_type && (
            <DetailRow label="Type" value={v.prevout.scriptpubkey_type} />
          )}
          <DetailRow label="ScriptSig (ASM)" value={<ScriptAsm asm={v.scriptsig_asm} />} />
          <DetailRow
            label="ScriptSig (HEX)"
            value={v.scriptsig ? v.scriptsig : <span className="text-muted-foreground">—</span>}
          />
          <DetailRow
            label="Witness"
            value={
              v.witness && v.witness.length > 0 ? (
                <div className="space-y-0.5">
                  {v.witness.map((w, i) => (
                    <div key={i}>{w || <span className="text-muted-foreground">∅</span>}</div>
                  ))}
                </div>
              ) : (
                <span className="text-muted-foreground">—</span>
              )
            }
          />
          <DetailRow
            label="nSequence"
            value={
              v.sequence != null
                ? `0x${v.sequence.toString(16).padStart(8, "0")}`
                : "—"
            }
          />
        </div>
      )}
    </div>
  );
}

function VoutRow({
  o,
  index,
  allVouts,
  props,
  registry,
}: {
  o: TxVout;
  index: number;
  allVouts: TxVout[];
  props?: OmniPropertyMap;
  registry: OmniRegistryStatus;
}) {
  const [open, setOpen] = useState(false);
  const opReturn = isOpReturn(o);
  const decoded = opReturn ? decodeOpReturn(o.scriptpubkey) : null;
  const addr = o.scriptpubkey_address;
  const omniProp = decoded?.kind === "omni" ? lookupProperty(decoded.message, props) : undefined;

  return (
    <div id={`vout-${index}`} className="surface-2 rounded border border-border overflow-hidden scroll-mt-24 transition-shadow">
      <div className="px-3 py-2 flex items-center justify-between gap-3">
        <div className="min-w-0 flex-1">
          {opReturn ? (
            <>
              <span className="text-[10px] uppercase font-semibold text-accent">OP_RETURN</span>
              {decoded?.kind === "omni" && (
                <span className="ml-2 font-mono text-[11px] text-accent">
                  {omniLabel(decoded.message)}
                  {omniProp && <span className="text-muted-foreground"> · {omniProp.name.trim()}</span>}
                </span>
              )}
              {decoded?.kind === "text" && (
                <span className="ml-2 font-mono text-[11px] text-muted-foreground truncate">"{decoded.text}"</span>
              )}
            </>
          ) : addr ? (
            <Link
              to="/address/$addr"
              params={{ addr }}
              className="font-mono text-xs hover:text-primary truncate block"
            >
              {addr}
            </Link>
          ) : (
            <span className="font-mono text-xs text-muted-foreground">
              {o.scriptpubkey_type ?? "unknown script"}
            </span>
          )}
          <span className="ml-1.5 text-[10px] text-muted-foreground">#{index}</span>
        </div>
        <div className="font-mono text-xs flex-shrink-0">{satsToTxc(o.value)} TXC</div>
        <button
          type="button"
          onClick={() => setOpen((s) => !s)}
          className="text-[10px] uppercase tracking-wide text-accent hover:text-primary flex items-center gap-1 flex-shrink-0"
          aria-expanded={open}
        >
          Details
          <ChevronDown
            className={`w-3 h-3 transition-transform ${open ? "rotate-180" : ""}`}
          />
        </button>
      </div>
      {open && (
        <div className="px-3 py-2 border-t border-border/60 bg-background/40">
          <DetailRow label="Index" value={`#${index}`} />
          <DetailRow label="Type" value={o.scriptpubkey_type ?? "—"} />
          <DetailRow label="Value" value={`${satsToTxc(o.value)} TXC`} />
          <DetailRow label="ScriptPubKey (ASM)" value={<ScriptAsm asm={o.scriptpubkey_asm} />} />
          <DetailRow label="ScriptPubKey (HEX)" value={o.scriptpubkey} />
          {opReturn && decoded?.kind === "omni" && (
            <DetailRow label="Omni" value={<OmniDetail msg={decoded.message} vouts={allVouts} prop={omniProp} registry={registry} />} mono={false} />
          )}
          {opReturn && decoded?.kind === "text" && (
            <DetailRow label="UTF-8" value={<>"{decoded.text}"</>} />
          )}
        </div>
      )}
    </div>
  );
}

/** Property referenced by a decoded Omni message, if the registry knows it. */
function lookupProperty(msg: OmniMessage, props?: OmniPropertyMap): OmniProperty | undefined {
  if (!props || !("propertyId" in msg)) return undefined;
  return props.get(msg.propertyId);
}

/**
 * Raw Omni amount plus, when divisibility is known, the human-readable value.
 * Unknown properties fall back to the raw integer so nothing is hidden, and
 * the note says whether the registry is still loading, failed, or simply
 * does not know this id (a token issued since the indexer last scanned).
 */
function OmniAmount({
  raw,
  prop,
  registry,
  divisible,
  compact = false,
  showRaw = false,
}: {
  raw: bigint;
  prop?: OmniProperty;
  registry: OmniRegistryStatus;
  /** Override when the message itself states divisibility (property creation). */
  divisible?: boolean;
  /** Per-recipient rows: number only; name and raw value live in the title. */
  compact?: boolean;
  /** With compact: also print the raw value beneath (keyboard/touch accessible). */
  showRaw?: boolean;
}) {
  const known = divisible ?? prop?.divisible;
  if (known === undefined) {
    const note =
      registry === "loading" ? "looking up property…"
      : registry === "error" ? "registry unavailable"
      : registry === "stale" ? "unknown property · last registry refresh failed"
      : registry === "ready" ? "unknown property"
      : "";
    return (
      <>
        <span className="text-foreground">{raw.toString()}</span>
        <span className="text-muted-foreground"> base units{note ? ` · ${note}` : ""}</span>
      </>
    );
  }
  const ticker = prop?.name.trim();
  const pretty = formatOmniAmount(raw, known);
  if (compact) {
    const title = `${pretty}${ticker ? ` ${ticker}` : ""}${known ? ` (raw ${raw.toString()})` : ""}`;
    return (
      <span className="inline-flex flex-col items-end" title={title}>
        <span className="text-foreground">{pretty}</span>
        {showRaw && known && <span className="text-muted-foreground text-[10px]">raw {raw.toString()}</span>}
      </span>
    );
  }
  return (
    <>
      <span className="text-foreground">{pretty}</span>
      {ticker && <span className="text-foreground"> {ticker}</span>}
      {known && <span className="text-muted-foreground"> · raw {raw.toString()}</span>}
    </>
  );
}

function PropertyLine({ id, prop }: { id: number; prop?: OmniProperty }) {
  return (
    <div>
      Property: <span className="text-foreground">#{id}</span>
      {prop && (
        <span className="text-foreground"> {prop.name.trim()}</span>
      )}
      {prop && (
        <span className="text-muted-foreground"> · {prop.divisible ? "divisible, 8 decimals" : "indivisible"}</span>
      )}
    </div>
  );
}

function SendToManyDetail({
  msg,
  vouts,
  prop,
  registry,
}: {
  msg: Extract<OmniMessage, { kind: "send-to-many" }>;
  vouts?: TxVout[];
  prop?: OmniProperty;
  registry: OmniRegistryStatus;
}) {
  const [showRaw, setShowRaw] = useState(false);
  const total = msg.outputs.reduce((a, o) => a + o.amount, 0n);
  const divisible = prop?.divisible === true;
  return (
    <div className="space-y-0.5 font-mono text-[11px]">
      <PropertyLine id={msg.propertyId} prop={prop} />
      <div className="flex flex-wrap items-baseline justify-between gap-x-3">
        <span>
          Recipients: <span className="text-foreground">{msg.outputs.length}</span> — Total:{" "}
          <OmniAmount raw={total} prop={prop} registry={registry} />
        </span>
        {divisible && (
          <button
            type="button"
            onClick={() => setShowRaw((v) => !v)}
            aria-pressed={showRaw}
            className="text-[10px] uppercase tracking-wide text-accent hover:text-primary"
          >
            {showRaw ? "Hide raw values" : "Show raw values"}
          </button>
        )}
      </div>
      <div className="pt-1 space-y-0.5">
        {msg.outputs.map((out, i) => {
          const addr = vouts?.[out.vout]?.scriptpubkey_address;
          return (
            <div key={i} className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
              {addr ? (
                <Link
                  to="/address/$addr"
                  params={{ addr }}
                  className="text-accent hover:text-primary truncate min-w-[12ch] flex-1 basis-[34ch]"
                >
                  {addr}
                </Link>
              ) : (
                <span className="text-muted-foreground min-w-[12ch] flex-1 basis-[34ch]">vout #{out.vout}</span>
              )}
              <span className="flex-shrink-0 tabular-nums ml-auto text-right">
                <OmniAmount raw={out.amount} prop={prop} registry={registry} compact showRaw={showRaw} />
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function OmniDetail({
  msg,
  vouts,
  prop,
  registry,
}: {
  msg: OmniMessage;
  vouts?: TxVout[];
  prop?: OmniProperty;
  registry: OmniRegistryStatus;
}) {
  switch (msg.kind) {
    case "simple-send":
      return (
        <div className="space-y-0.5 font-mono text-[11px]">
          <PropertyLine id={msg.propertyId} prop={prop} />
          <div>Amount: <OmniAmount raw={msg.amount} prop={prop} registry={registry} /></div>
        </div>
      );
    case "send-to-many":
      return <SendToManyDetail msg={msg} vouts={vouts} prop={prop} registry={registry} />;
    case "grant":
    case "revoke":
      return (
        <div className="space-y-0.5 font-mono text-[11px]">
          <PropertyLine id={msg.propertyId} prop={prop} />
          <div>Amount: <OmniAmount raw={msg.amount} prop={prop} registry={registry} /></div>
          {msg.note && <div>Note: <span className="text-foreground">{msg.note}</span></div>}
        </div>
      );
    case "create-fixed":
    case "create-managed":
      return (
        <div className="space-y-0.5 font-mono text-[11px]">
          <div>Name: <span className="text-foreground">{msg.name || "—"}</span></div>
          <div>
            Type:{" "}
            <span className="text-foreground">
              {msg.propertyType === 2 ? "divisible, 8 decimals" : msg.propertyType === 1 ? "indivisible" : `type ${msg.propertyType}`}
            </span>
          </div>
          {msg.category && <div>Category: <span className="text-foreground">{msg.category}/{msg.subcategory}</span></div>}
          {msg.url && <div>URL: <span className="text-foreground break-all">{msg.url}</span></div>}
          {"amount" in msg && (
            <div>
              Initial supply:{" "}
              <OmniAmount
                raw={msg.amount}
                registry={registry}
                divisible={msg.propertyType === 2 ? true : msg.propertyType === 1 ? false : undefined}
              />
            </div>
          )}
        </div>
      );
    case "close-crowdsale":
    case "change-issuer":
      return (
        <div className="font-mono text-[11px]">
          <PropertyLine id={msg.propertyId} prop={prop} />
        </div>
      );
    default:
      return null;
  }
}

export function TxFlow({ tx }: { tx: Tx }) {
  // Only fetch the Omni property registry when the transaction carries an
  // Omni payload; plain TXC transfers never make the request.
  const omniPropertyIds = useMemo(() => {
    const ids: number[] = [];
    for (const o of tx.vout) {
      if (!isOpReturn(o)) continue;
      const d = decodeOpReturn(o.scriptpubkey);
      if (d.kind === "omni" && "propertyId" in d.message) ids.push(d.message.propertyId);
    }
    return ids;
  }, [tx.vout]);
  const hasOmni = tx.vout.some((o) => isOpReturn(o) && decodeOpReturn(o.scriptpubkey).kind === "omni");
  // The hook refreshes the registry (rate-limited) while this transaction
  // references a property id the loaded map lacks.
  const { data: props, status: registry } = useOmniProperties(hasOmni, omniPropertyIds);
  return (
    <div className="grid md:grid-cols-2 gap-4">
      <div>
        <div className="text-[10px] uppercase tracking-widest text-muted-foreground mb-2">
          Inputs ({tx.vin.length})
        </div>
        <div className="space-y-2">
          {tx.vin.map((v, i) => <VinRow key={i} v={v} index={i} />)}
        </div>
      </div>
      <div>
        <div className="text-[10px] uppercase tracking-widest text-muted-foreground mb-2">
          Outputs ({tx.vout.length})
        </div>
        <div className="space-y-2">
          {tx.vout.map((o, i) => <VoutRow key={i} o={o} index={i} allVouts={tx.vout} props={props} registry={registry} />)}
        </div>
      </div>
    </div>
  );
}
