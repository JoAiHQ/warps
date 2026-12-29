import React, { useMemo, useState } from "react";
import { useAppContext } from "../../../ui/lib/components";
import {
  alphaColor,
  contactName,
  contrastTextColor,
  displayDate,
  formatItemPrice,
  normalizeHexColor,
  pricingPeriodSuffix,
  proposalEffectiveStatus,
  proposalStatusLabel,
  type ProposalItem,
  type ProposalView,
  type TeamBranding,
} from "./helpers";

type Props = {
  view: ProposalView;
  team: TeamBranding | null;
  locale: string;
};

function initials(value: string): string {
  const parts = value.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0]!.slice(0, 2).toUpperCase();
  return `${parts[0]![0] ?? ""}${parts[1]![0] ?? ""}`.toUpperCase();
}

function ItemRow({
  item,
  currency,
  locale,
  isDe,
}: {
  item: ProposalItem;
  currency: string;
  locale: string;
  isDe: boolean;
}) {
  const quantity = item.quantity && item.quantity > 1 ? item.quantity : null;
  const snapshot = item.snapshot;
  const name = snapshot?.name?.trim() || (isDe ? "Position" : "Item");
  const description = snapshot?.description?.trim() || null;
  const price = formatItemPrice(item, currency, locale);
  const period = pricingPeriodSuffix(item.pricingModel, isDe);

  return (
    <div className="flex items-start justify-between gap-4 border-b border-warp-border px-4 py-3 last:border-b-0">
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-medium leading-snug text-warp-fg">
            {quantity ? `${quantity}× ` : ""}
            {name}
          </span>
          <span
            className={
              item.required
                ? "inline-flex shrink-0 items-center rounded-full border border-warp-border-strong bg-warp-surface px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-warp-fg"
                : "inline-flex shrink-0 items-center rounded-full border border-warp-border bg-warp-surface-secondary px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-warp-fg"
            }
          >
            {item.required
              ? isDe
                ? "Inklusive"
                : "Included"
              : isDe
                ? "Optional"
                : "Optional"}
          </span>
        </div>
        {description ? (
          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-warp-fg-muted">
            {description}
          </p>
        ) : null}
      </div>
      {price ? (
        <div className="shrink-0 pt-0.5 text-right">
          <div className="text-sm font-semibold tabular-nums text-warp-fg">
            {price}
          </div>
          {period ? (
            <div className="text-[11px] text-warp-fg-muted">{period}</div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

export function ProposalCard({ view, team, locale }: Props) {
  const { copyToClipboard } = useAppContext();
  const [copied, setCopied] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);
  const isDe = locale.toLowerCase().startsWith("de");
  const accent = normalizeHexColor(team?.accentColor);
  const accentText = contrastTextColor(accent);
  const teamName = team?.name?.trim() || (isDe ? "Angebot" : "Proposal");
  const logoUrl = team?.logoUrl?.trim() || null;
  const currency = team?.currency || "EUR";

  const copy = useMemo(
    () =>
      isDe
        ? {
            proposalFor: "Angebot für",
            items: "Positionen",
            validUntil: "Gültig bis",
            quote: "Angebot",
            net: "Preise exkl. USt.",
            gross: "Preise inkl. USt.",
            share: "Freigabelink",
            copy: "Kopieren",
            copied: "Kopiert",
            open: "Öffnen",
            noLink: "Noch nicht veröffentlicht",
            noItems: "Keine Positionen",
            optionalHint:
              "Optionale Empfehlungen kann der Kunde auf der Angebotsseite aktivieren.",
          }
        : {
            proposalFor: "Proposal for",
            items: "Items",
            validUntil: "Valid until",
            quote: "Quote",
            net: "Prices excl. VAT",
            gross: "Prices incl. VAT",
            share: "Share link",
            copy: "Copy",
            copied: "Copied",
            open: "Open",
            noLink: "Not published yet",
            noItems: "No items",
            optionalHint:
              "The client can toggle optional recommendations on the proposal page.",
          },
    [isDe],
  );

  if (!view.id && !view.title && !view.shareUrl) {
    return (
      <div className="mx-auto w-full max-w-2xl rounded-2xl border border-warp-border bg-warp-surface p-6 text-center">
        <p className="text-sm font-semibold text-warp-fg">
          {isDe ? "Angebot nicht gefunden" : "Proposal not found"}
        </p>
        <p className="mt-1 text-xs text-warp-fg-muted">
          {isDe
            ? "Die Antwort enthielt keine Angebotsdaten."
            : "The response did not include proposal data."}
        </p>
      </div>
    );
  }

  const statusKey = proposalEffectiveStatus(view, isDe);
  const status = proposalStatusLabel(statusKey, isDe);
  const client = contactName(view.contact);
  const hasOptional = view.items.some((item) => !item.required);
  const validUntil = displayDate(view.validUntil, locale);

  const handleCopy = () => {
    if (!view.shareUrl) return;
    copyToClipboard(view.shareUrl);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="mx-auto w-full max-w-2xl overflow-hidden rounded-2xl border border-warp-border bg-warp-surface shadow-sm">
      <div className="h-1.5 w-full" style={{ backgroundColor: accent }} />
      <div className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3">
            {logoUrl && !logoFailed ? (
              <div className="flex h-11 max-w-[150px] shrink-0 items-center rounded-xl border border-warp-border bg-white px-2.5 py-1.5">
                <img
                  src={logoUrl}
                  alt={teamName}
                  className="h-7 w-auto max-w-[130px] object-contain"
                  onError={() => setLogoFailed(true)}
                />
              </div>
            ) : (
              <div
                className="grid size-11 shrink-0 place-items-center rounded-xl text-sm font-bold"
                style={{ backgroundColor: accent, color: accentText }}
                aria-hidden="true"
              >
                {initials(teamName)}
              </div>
            )}
            <div className="min-w-0">
              <div className="truncate text-[11px] font-semibold uppercase tracking-[0.16em] text-warp-fg-muted">
                {teamName}
              </div>
              {view.id ? (
                <div className="mt-0.5 text-xs text-warp-fg-muted">
                  #{view.id}
                </div>
              ) : null}
            </div>
          </div>
          <span
            className={
              status.tone === "accent"
                ? "shrink-0 rounded-full border border-warp-border px-2.5 py-1 text-[11px] font-semibold text-warp-fg"
                : status.tone === "danger"
                  ? "shrink-0 rounded-full bg-red-500/10 px-2.5 py-1 text-[11px] font-semibold text-red-600 dark:text-red-300"
                  : "shrink-0 rounded-full bg-warp-surface-secondary px-2.5 py-1 text-[11px] font-semibold text-warp-fg-secondary"
            }
            style={
              status.tone === "accent"
                ? { backgroundColor: alphaColor(accent, 0.12) }
                : undefined
            }
          >
            {status.label}
          </span>
        </div>

        <div className="mt-4">
          <h2 className="text-xl font-semibold leading-tight tracking-tight text-warp-fg">
            {view.title || (isDe ? "Kundenangebot" : "Client proposal")}
          </h2>
          {client ? (
            <p className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm text-warp-fg-secondary">
              <span className="font-medium text-warp-fg">
                {copy.proposalFor} {client}
              </span>
              {view.contact?.email ? (
                <span className="text-xs text-warp-fg-muted">
                  · {view.contact.email}
                </span>
              ) : null}
            </p>
          ) : null}
          {view.objective ? (
            <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-warp-fg-muted">
              {view.objective}
            </p>
          ) : null}
        </div>

        <div className="mt-4 overflow-hidden rounded-xl border border-warp-border">
          <div className="flex items-center justify-between border-b border-warp-border bg-warp-surface-secondary px-4 py-2">
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-warp-fg-muted">
              {copy.items}
            </span>
            <span className="text-xs font-medium text-warp-fg-muted">
              {view.items.length}
            </span>
          </div>
          {view.items.length > 0 ? (
            view.items.map((item, index) => (
              <ItemRow
                key={item.id ?? `${item.snapshot?.name ?? "item"}-${index}`}
                item={item}
                currency={currency}
                locale={locale}
                isDe={isDe}
              />
            ))
          ) : (
            <div className="px-4 py-4 text-xs text-warp-fg-muted">
              {copy.noItems}
            </div>
          )}
        </div>

        {(validUntil || view.quoteId || view.priceMode) && (
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-warp-fg-muted">
            {validUntil ? (
              <span>
                {copy.validUntil} {validUntil}
              </span>
            ) : null}
            {view.quoteId ? (
              <span>
                {copy.quote} #{view.quoteId}
              </span>
            ) : null}
            {view.priceMode ? (
              <span>{view.priceMode === "net" ? copy.net : copy.gross}</span>
            ) : null}
          </div>
        )}

        {view.shareUrl ? (
          <div className="mt-4 rounded-xl border border-warp-border bg-warp-surface-secondary p-3.5">
            <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-warp-fg-muted">
              {copy.share}
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <div className="min-w-0 flex-1 truncate rounded-lg border border-warp-border bg-warp-surface px-2.5 py-2 text-xs text-warp-fg-secondary">
                {view.shareUrl}
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="shrink-0 rounded-lg border border-warp-border bg-warp-surface px-3 py-2 text-xs font-medium text-warp-fg transition-colors hover:bg-warp-surface-secondary"
              >
                {copied ? copy.copied : copy.copy}
              </button>
              <a
                href={view.shareUrl}
                target="_blank"
                rel="noreferrer"
                className="shrink-0 rounded-lg border border-warp-border px-3 py-2 text-xs font-semibold transition-opacity hover:opacity-90"
                style={{ backgroundColor: accent, color: accentText }}
              >
                {copy.open}
              </a>
            </div>
          </div>
        ) : (
          <div className="mt-4 rounded-xl border border-warp-border bg-warp-surface-secondary px-3.5 py-2.5 text-xs text-warp-fg-muted">
            {copy.noLink}
          </div>
        )}

        {hasOptional ? (
          <p className="mt-3 text-[11px] leading-relaxed text-warp-fg-muted">
            {copy.optionalHint}
          </p>
        ) : null}
      </div>
    </div>
  );
}
