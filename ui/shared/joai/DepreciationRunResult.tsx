import React from 'react'
import { EmptyMessage } from '@openai/apps-sdk-ui/components/EmptyMessage'
import { useAppContext } from '../../lib/components'
import { accountingValue } from './accountingLabels'
import { ASSET_UI } from './assetUiLabels'
import { asRecord, extractOutputRecord, formatCents, formatDateOnly, valueToDisplay } from './helpers'

export function DepreciationRunResult() {
  const { data, copyToClipboard, locale, t } = useAppContext()
  const record = extractOutputRecord(data, ['DEPRECIATION_RUN'])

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
  const entry = asRecord(record.entry)

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-warp-fg">
            {t(ASSET_UI.depreciation)} {valueToDisplay(record.fiscalYear)} · {accountingValue(t, record.status) ?? valueToDisplay(record.status)}
          </h3>
          <div className="mt-0.5 text-xs text-warp-fg-muted">
            {t(ASSET_UI.total)}: <span className="font-semibold tabular-nums text-warp-fg">{formatCents(record.total, 'EUR', locale)}</span>
            {entry ? <span> · {valueToDisplay(entry.text)}</span> : null}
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

      {rows.length > 0 ? (
        <div className="overflow-hidden rounded-lg border border-warp-border bg-warp-surface">
          <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] gap-3 border-b border-warp-border bg-warp-surface-secondary/60 px-3.5 py-2 text-[11px] font-medium uppercase tracking-wide text-warp-fg-secondary">
            <span>{t(ASSET_UI.number)}</span>
            <span>{t(ASSET_UI.name)}</span>
            <span className="text-right">{t(ASSET_UI.amount)}</span>
          </div>
          {rows.map((row, index) => (
            <div key={index} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-baseline gap-3 border-b border-warp-border px-3.5 py-2 last:border-b-0">
              <span className="font-mono text-xs text-warp-fg-secondary">{valueToDisplay(row.number)}</span>
              <span className="truncate text-sm text-warp-fg">{valueToDisplay(row.name)}</span>
              <span className="text-right text-sm tabular-nums text-warp-fg">{formatCents(row.amount, 'EUR', locale)}</span>
            </div>
          ))}
        </div>
      ) : null}

      {entry ? (
        <div className="rounded-lg border border-warp-border bg-warp-surface px-3.5 py-2.5 text-xs text-warp-fg-muted">
          <span className="font-medium text-warp-fg-secondary">{t(ASSET_UI.entry)}</span>
          <span className="mx-1">·</span>
          {valueToDisplay(entry.text)}
          <span className="mx-1">·</span>
          {formatDateOnly(entry.bookedAt, locale)}
        </div>
      ) : null}
    </div>
  )
}
