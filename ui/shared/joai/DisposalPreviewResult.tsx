import React from 'react'
import { EmptyMessage } from '@openai/apps-sdk-ui/components/EmptyMessage'
import { useAppContext } from '../../lib/components'
import { ASSET_UI } from './assetUiLabels'
import { asRecord, extractOutputRecord, formatCents, formatDateOnly, valueToDisplay } from './helpers'

export function DisposalPreviewResult() {
  const { data, copyToClipboard, locale, t } = useAppContext()
  const record = extractOutputRecord(data, ['DISPOSAL_PREVIEW'])

  if (!record || Object.keys(record).length === 0) {
    return (
      <div className="flex justify-center py-10">
        <EmptyMessage fill="none">
          <EmptyMessage.Title className="text-warp-fg">{t(ASSET_UI.emptyDisposal)}</EmptyMessage.Title>
        </EmptyMessage>
      </div>
    )
  }

  const lines = (Array.isArray(record.lines) ? record.lines : []).map((line) => asRecord(line) ?? {})
  const blockers = (Array.isArray(record.blockers) ? record.blockers : []).map((blocker) => asRecord(blocker) ?? {})
  const currency = typeof record.currency === 'string' ? record.currency : 'EUR'
  const gainLoss = typeof record.gainLoss === 'number' ? record.gainLoss : 0

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-warp-fg">{t(ASSET_UI.disposal)}</h3>
          <div className="mt-0.5 text-xs text-warp-fg-muted">
            {t(ASSET_UI.disposedOn)}: {formatDateOnly(record.disposedOn, locale)}
            {record.ready ? <span> · {t(ASSET_UI.ready)}</span> : null}
          </div>
        </div>
        <button
          type="button"
          onClick={() => copyToClipboard(JSON.stringify(record, null, 2))}
          className="shrink-0 rounded-md px-2 py-1 text-xs font-medium text-warp-fg-muted transition-colors hover:bg-warp-surface-secondary hover:text-warp-fg"
        >
          {t(ASSET_UI.copy)}
        </button>
      </div>

      {blockers.length > 0 ? (
        <div className="rounded-lg border border-rose-400/40 bg-rose-400/10 px-3 py-2">
          <div className="text-[11px] font-semibold uppercase tracking-wide text-rose-700 dark:text-rose-300">{t(ASSET_UI.blockers)}</div>
          <ul className="mt-1 list-inside list-disc space-y-1 text-xs text-rose-700 dark:text-rose-300">
            {blockers.map((blocker, index) => (
              <li key={index}>{valueToDisplay(blocker.message ?? blocker.code)}</li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <div className="rounded-lg border border-warp-border bg-warp-surface px-3 py-2.5">
          <div className="text-[11px] font-medium uppercase tracking-wide text-warp-fg-secondary">{t(ASSET_UI.finalDepreciation)}</div>
          <div className="mt-1 text-base font-semibold tabular-nums text-warp-fg">{formatCents(record.finalDepreciation, currency, locale)}</div>
        </div>
        <div className="rounded-lg border border-warp-border bg-warp-surface px-3 py-2.5">
          <div className="text-[11px] font-medium uppercase tracking-wide text-warp-fg-secondary">{t(ASSET_UI.bookValue)}</div>
          <div className="mt-1 text-base font-semibold tabular-nums text-warp-fg">{formatCents(record.bookValue, currency, locale)}</div>
        </div>
        <div className="rounded-lg border border-warp-border bg-warp-surface px-3 py-2.5">
          <div className="text-[11px] font-medium uppercase tracking-wide text-warp-fg-secondary">{t(ASSET_UI.proceeds)}</div>
          <div className="mt-1 text-base font-semibold tabular-nums text-warp-fg">{formatCents(record.proceeds, currency, locale)}</div>
        </div>
        <div className="rounded-lg border border-warp-border bg-warp-surface px-3 py-2.5">
          <div className="text-[11px] font-medium uppercase tracking-wide text-warp-fg-secondary">{t(ASSET_UI.vat)}</div>
          <div className="mt-1 text-base font-semibold tabular-nums text-warp-fg">{formatCents(record.vat, currency, locale)}</div>
        </div>
        <div className="rounded-lg border border-warp-border bg-warp-surface px-3 py-2.5">
          <div className="text-[11px] font-medium uppercase tracking-wide text-warp-fg-secondary">{t(ASSET_UI.gainLoss)}</div>
          <div className="mt-1 text-base font-semibold tabular-nums text-warp-fg">{formatCents(gainLoss, currency, locale)}</div>
        </div>
      </div>

      {lines.length > 0 ? (
        <div className="overflow-hidden rounded-lg border border-warp-border bg-warp-surface">
          <div className="grid grid-cols-[minmax(0,1fr)_auto_auto] gap-3 border-b border-warp-border bg-warp-surface-secondary/60 px-3.5 py-2 text-[11px] font-medium uppercase tracking-wide text-warp-fg-secondary">
            <span>{t(ASSET_UI.account)}</span>
            <span className="text-right">{t(ASSET_UI.debit)}</span>
            <span className="text-right">{t(ASSET_UI.credit)}</span>
          </div>
          {lines.map((line, index) => (
            <div key={index} className="grid grid-cols-[minmax(0,1fr)_auto_auto] items-baseline gap-3 border-b border-warp-border px-3.5 py-2 last:border-b-0">
              <div className="min-w-0">
                <span className="font-mono text-xs text-warp-fg-secondary">{valueToDisplay(line.accountCode)}</span>
                <span className="ml-2 text-sm text-warp-fg">{valueToDisplay(line.accountName)}</span>
              </div>
              <span className="text-right text-sm tabular-nums text-warp-fg">{line.debit ? formatCents(line.debit, currency, locale) : '—'}</span>
              <span className="text-right text-sm tabular-nums text-warp-fg">{line.credit ? formatCents(line.credit, currency, locale) : '—'}</span>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  )
}
