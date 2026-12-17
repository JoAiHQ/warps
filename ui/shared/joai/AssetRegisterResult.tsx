import React from 'react'
import { EmptyMessage } from '@openai/apps-sdk-ui/components/EmptyMessage'
import { useAppContext } from '../../lib/components'
import { ASSET_UI } from './assetUiLabels'
import { asRecord, extractOutputRecord, formatCents, valueToDisplay } from './helpers'

export function AssetRegisterResult() {
  const { data, copyToClipboard, locale, t } = useAppContext()
  const record = extractOutputRecord(data, ['ASSET_REGISTER'])

  if (!record || Object.keys(record).length === 0) {
    return (
      <div className="flex justify-center py-10">
        <EmptyMessage fill="none">
          <EmptyMessage.Title className="text-warp-fg">{t(ASSET_UI.emptyAssets)}</EmptyMessage.Title>
        </EmptyMessage>
      </div>
    )
  }

  const totals = asRecord(record.totals) ?? {}
  const reconciliation = asRecord(record.reconciliation)
  const categories = (Array.isArray(record.categories) ? record.categories : []).map((category) => asRecord(category) ?? {})
  const assets = (Array.isArray(record.assets) ? record.assets : []).map((asset) => asRecord(asset) ?? {})
  const currency = typeof record.currency === 'string' ? record.currency : 'EUR'
  const matches = reconciliation?.matches === true

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-warp-fg">
            {t(ASSET_UI.register)} {valueToDisplay(record.fiscalYear)}
          </h3>
          {reconciliation ? (
            <div className="mt-0.5 text-xs text-warp-fg-muted">{matches ? t(ASSET_UI.reconciled) : t(ASSET_UI.mismatch)}</div>
          ) : null}
        </div>
        <button
          type="button"
          onClick={() => copyToClipboard(JSON.stringify(record, null, 2))}
          className="shrink-0 rounded-md px-2 py-1 text-xs font-medium text-warp-fg-muted transition-colors hover:bg-warp-surface-secondary hover:text-warp-fg"
        >
          {t(ASSET_UI.copy)}
        </button>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        <div className="rounded-lg border border-warp-border bg-warp-surface px-3 py-2.5">
          <div className="text-[11px] font-medium uppercase tracking-wide text-warp-fg-secondary">{t(ASSET_UI.cost)}</div>
          <div className="mt-1 text-base font-semibold tabular-nums text-warp-fg">{formatCents(totals.closingCost, currency, locale)}</div>
        </div>
        <div className="rounded-lg border border-warp-border bg-warp-surface px-3 py-2.5">
          <div className="text-[11px] font-medium uppercase tracking-wide text-warp-fg-secondary">{t(ASSET_UI.depreciation)}</div>
          <div className="mt-1 text-base font-semibold tabular-nums text-warp-fg">{formatCents(totals.depreciation, currency, locale)}</div>
        </div>
        <div className="rounded-lg border border-warp-border bg-warp-surface px-3 py-2.5">
          <div className="text-[11px] font-medium uppercase tracking-wide text-warp-fg-secondary">{t(ASSET_UI.closingBookValue)}</div>
          <div className="mt-1 text-base font-semibold tabular-nums text-warp-fg">{formatCents(totals.closingBookValue, currency, locale)}</div>
        </div>
      </div>

      {categories.length > 0 ? (
        <div className="overflow-hidden rounded-lg border border-warp-border bg-warp-surface">
          <div className="grid grid-cols-[minmax(0,1fr)_auto_auto_auto] gap-3 border-b border-warp-border bg-warp-surface-secondary/60 px-3.5 py-2 text-[11px] font-medium uppercase tracking-wide text-warp-fg-secondary">
            <span>{t(ASSET_UI.category)}</span>
            <span className="text-right">{t(ASSET_UI.additions)}</span>
            <span className="text-right">{t(ASSET_UI.depreciation)}</span>
            <span className="text-right">{t(ASSET_UI.closingBookValue)}</span>
          </div>
          {categories.map((category, index) => (
            <div key={index} className="grid grid-cols-[minmax(0,1fr)_auto_auto_auto] items-baseline gap-3 border-b border-warp-border px-3.5 py-2 last:border-b-0">
              <span className="truncate text-sm text-warp-fg">{valueToDisplay(category.label ?? category.key)}</span>
              <span className="text-right text-sm tabular-nums text-warp-fg">{formatCents(category.additions, currency, locale)}</span>
              <span className="text-right text-sm tabular-nums text-warp-fg">{formatCents(category.depreciation, currency, locale)}</span>
              <span className="text-right text-sm font-medium tabular-nums text-warp-fg">{formatCents(category.closingBookValue, currency, locale)}</span>
            </div>
          ))}
        </div>
      ) : null}

      {assets.length > 0 ? (
        <div className="overflow-hidden rounded-lg border border-warp-border bg-warp-surface">
          <div className="grid grid-cols-[auto_minmax(0,1fr)_auto_auto] gap-3 border-b border-warp-border bg-warp-surface-secondary/60 px-3.5 py-2 text-[11px] font-medium uppercase tracking-wide text-warp-fg-secondary">
            <span>{t(ASSET_UI.number)}</span>
            <span>{t(ASSET_UI.name)}</span>
            <span className="text-right">{t(ASSET_UI.depreciation)}</span>
            <span className="text-right">{t(ASSET_UI.closingBookValue)}</span>
          </div>
          {assets.map((asset, index) => (
            <div key={index} className="grid grid-cols-[auto_minmax(0,1fr)_auto_auto] items-baseline gap-3 border-b border-warp-border px-3.5 py-2 last:border-b-0">
              <span className="font-mono text-xs text-warp-fg-secondary">{valueToDisplay(asset.number)}</span>
              <span className="truncate text-sm text-warp-fg">{valueToDisplay(asset.name)}</span>
              <span className="text-right text-sm tabular-nums text-warp-fg">{formatCents(asset.depreciation, currency, locale)}</span>
              <span className="text-right text-sm font-medium tabular-nums text-warp-fg">{formatCents(asset.closingBookValue, currency, locale)}</span>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  )
}
