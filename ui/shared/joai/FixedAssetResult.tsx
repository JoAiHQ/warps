import React from 'react'
import { EmptyMessage } from '@openai/apps-sdk-ui/components/EmptyMessage'
import { useAppContext } from '../../lib/components'
import { accountingValue } from './accountingLabels'
import { ASSET_UI } from './assetUiLabels'
import { asRecord, extractOutputRecord, formatCents, formatDateOnly, valueToDisplay } from './helpers'

export function FixedAssetResult() {
  const { data, copyToClipboard, locale, t } = useAppContext()
  const record = extractOutputRecord(data, ['FIXED_ASSET'])

  if (!record || Object.keys(record).length === 0) {
    return (
      <div className="flex justify-center py-10">
        <EmptyMessage fill="none">
          <EmptyMessage.Title className="text-warp-fg">{t(ASSET_UI.emptyAssets)}</EmptyMessage.Title>
        </EmptyMessage>
      </div>
    )
  }

  const currency = typeof record.currency === 'string' ? record.currency : 'EUR'
  const schedule = (Array.isArray(record.schedule) ? record.schedule : []).map((row) => asRecord(row) ?? {})
  const warnings = Array.isArray(record.warnings) ? record.warnings : []
  const meta = ([
    [t(ASSET_UI.number), record.number],
    [t(ASSET_UI.category), record.categoryLabel ?? record.category],
    [t(ASSET_UI.status), accountingValue(t, record.status)],
    [t(ASSET_UI.acquiredOn), formatDateOnly(record.acquiredOn, locale)],
    [t(ASSET_UI.disposedOn), formatDateOnly(record.disposedOn, locale)],
    [t(ASSET_UI.method), accountingValue(t, record.depreciationMethod)],
  ] as Array<[string, unknown]>).filter(([, value]) => value !== undefined && value !== null && value !== '')

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-sm font-semibold text-warp-fg">{valueToDisplay(record.name)}</h3>
          <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-warp-fg-muted">
            {meta.map(([label, value]) => (
              <span key={label}>
                <span className="font-medium text-warp-fg-secondary">{label}</span>
                <span className="mx-1">·</span>
                {valueToDisplay(value, locale)}
              </span>
            ))}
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

      {warnings.includes('no_acquisition_entry') ? (
        <div className="rounded-lg border border-amber-400/40 bg-amber-400/10 px-3 py-2 text-xs text-amber-700 dark:text-amber-300">
          {t(ASSET_UI.noAcquisitionEntry)}
        </div>
      ) : null}

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <div className="rounded-lg border border-warp-border bg-warp-surface px-3 py-2.5">
          <div className="text-[11px] font-medium uppercase tracking-wide text-warp-fg-secondary">{t(ASSET_UI.cost)}</div>
          <div className="mt-1 text-base font-semibold tabular-nums text-warp-fg">{formatCents(record.cost, currency, locale)}</div>
        </div>
        <div className="rounded-lg border border-warp-border bg-warp-surface px-3 py-2.5">
          <div className="text-[11px] font-medium uppercase tracking-wide text-warp-fg-secondary">{t(ASSET_UI.bookValue)}</div>
          <div className="mt-1 text-base font-semibold tabular-nums text-warp-fg">{formatCents(record.bookValue, currency, locale)}</div>
        </div>
        <div className="rounded-lg border border-warp-border bg-warp-surface px-3 py-2.5">
          <div className="text-[11px] font-medium uppercase tracking-wide text-warp-fg-secondary">{t(ASSET_UI.cumulativeDepreciation)}</div>
          <div className="mt-1 text-base font-semibold tabular-nums text-warp-fg">{formatCents(record.cumulativeDepreciation, currency, locale)}</div>
        </div>
        <div className="rounded-lg border border-warp-border bg-warp-surface px-3 py-2.5">
          <div className="text-[11px] font-medium uppercase tracking-wide text-warp-fg-secondary">{t(ASSET_UI.annualDepreciation)}</div>
          <div className="mt-1 text-base font-semibold tabular-nums text-warp-fg">{formatCents(record.annualDepreciation, currency, locale)}</div>
        </div>
      </div>

      {schedule.length > 0 ? (
        <div className="overflow-hidden rounded-lg border border-warp-border bg-warp-surface">
          <div className="border-b border-warp-border bg-warp-surface-secondary/60 px-3.5 py-2 text-[11px] font-medium uppercase tracking-wide text-warp-fg-secondary">
            {t(ASSET_UI.schedule)}
          </div>
          <div className="grid grid-cols-[auto_minmax(0,1fr)_auto_auto] gap-3 border-b border-warp-border px-3.5 py-2 text-[11px] font-medium uppercase tracking-wide text-warp-fg-secondary">
            <span>{t(ASSET_UI.fiscalYear)}</span>
            <span>{t(ASSET_UI.status)}</span>
            <span className="text-right">{t(ASSET_UI.amount)}</span>
            <span className="text-right">{t(ASSET_UI.bookValue)}</span>
          </div>
          {schedule.map((row, index) => (
            <div key={index} className="grid grid-cols-[auto_minmax(0,1fr)_auto_auto] items-baseline gap-3 border-b border-warp-border px-3.5 py-2 last:border-b-0">
              <span className="font-mono text-xs text-warp-fg-secondary">{valueToDisplay(row.fiscalYear)}</span>
              <span className="text-xs text-warp-fg-muted">{accountingValue(t, row.status) ?? '—'}</span>
              <span className="text-right text-sm tabular-nums text-warp-fg">{formatCents(row.amount, currency, locale)}</span>
              <span className="text-right text-sm tabular-nums text-warp-fg">{formatCents(row.bookValue, currency, locale)}</span>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  )
}
