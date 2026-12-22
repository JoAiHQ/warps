import React from 'react'
import { EmptyMessage } from '@openai/apps-sdk-ui/components/EmptyMessage'
import { useAppContext } from '../../lib/components'
import { accountingValue } from './accountingLabels'
import { ASSET_UI } from './assetUiLabels'
import { asRecord, extractOutputRecord, formatCents, valueToDisplay } from './helpers'

export function DepreciationPreviewResult() {
  const { data, copyToClipboard, locale, t } = useAppContext()
  const record = extractOutputRecord(data, ['DEPRECIATION_PREVIEW'])

  if (!record || Object.keys(record).length === 0) {
    return (
      <div className="flex justify-center py-10">
        <EmptyMessage fill="none">
          <EmptyMessage.Title className="text-warp-fg">{t(ASSET_UI.emptyPreview)}</EmptyMessage.Title>
        </EmptyMessage>
      </div>
    )
  }

  const rows = (Array.isArray(record.rows) ? record.rows : []).map((row) => asRecord(row) ?? {})
  const blockers = (Array.isArray(record.blockers) ? record.blockers : []).map((blocker) => asRecord(blocker) ?? {})
  const run = asRecord(record.run)

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-warp-fg">
            {t(ASSET_UI.depreciation)} {valueToDisplay(record.fiscalYear)}
          </h3>
          <div className="mt-0.5 text-xs text-warp-fg-muted">
            {t(ASSET_UI.total)}: <span className="font-semibold tabular-nums text-warp-fg">{formatCents(record.total, 'EUR', locale)}</span>
            {run ? <span> · {accountingValue(t, run.status) ?? valueToDisplay(run.status)}</span> : null}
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

      {rows.length === 0 ? (
        <div className="flex justify-center py-10">
          <EmptyMessage fill="none">
            <EmptyMessage.Title className="text-warp-fg">{t(ASSET_UI.emptyPreview)}</EmptyMessage.Title>
          </EmptyMessage>
        </div>
      ) : (
        <div className="overflow-hidden rounded-lg border border-warp-border bg-warp-surface">
          <div className="grid grid-cols-[auto_minmax(0,1fr)_auto_auto] gap-3 border-b border-warp-border bg-warp-surface-secondary/60 px-3.5 py-2 text-[11px] font-medium uppercase tracking-wide text-warp-fg-secondary">
            <span>{t(ASSET_UI.number)}</span>
            <span>{t(ASSET_UI.name)}</span>
            <span className="text-right">{t(ASSET_UI.amount)}</span>
            <span className="text-right">{t(ASSET_UI.bookValue)}</span>
          </div>
          {rows.map((row, index) => (
            <div key={index} className="grid grid-cols-[auto_minmax(0,1fr)_auto_auto] items-baseline gap-3 border-b border-warp-border px-3.5 py-2 last:border-b-0">
              <span className="font-mono text-xs text-warp-fg-secondary">{valueToDisplay(row.number)}</span>
              <div className="min-w-0">
                <div className="truncate text-sm text-warp-fg">{valueToDisplay(row.name)}</div>
                <div className="text-[11px] text-warp-fg-muted">{valueToDisplay(row.categoryLabel ?? row.category)} · {accountingValue(t, row.status) ?? '—'}</div>
              </div>
              <span className="text-right text-sm tabular-nums text-warp-fg">{formatCents(row.amount, 'EUR', locale)}</span>
              <span className="text-right text-sm tabular-nums text-warp-fg">{formatCents(row.bookValue, 'EUR', locale)}</span>
            </div>
          ))}
          <div className="grid grid-cols-[auto_minmax(0,1fr)_auto_auto] gap-3 bg-warp-surface-secondary/50 px-3.5 py-2 text-sm font-semibold text-warp-fg">
            <span />
            <span>{t(ASSET_UI.total)}</span>
            <span className="text-right tabular-nums">{formatCents(record.total, 'EUR', locale)}</span>
            <span />
          </div>
        </div>
      )}
    </div>
  )
}
