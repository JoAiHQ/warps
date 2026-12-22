import React from 'react'
import { useAppContext } from '../../lib/components'
import { accountingValue } from './accountingLabels'
import { ASSET_UI } from './assetUiLabels'
import { formatCents, mapListItems, valueToDisplay } from './helpers'
import { ListResult } from './ListResult'

export function FixedAssetsListResult() {
  const { data, locale, t } = useAppContext()

  const items = mapListItems(data, (asset) => {
    const currency = typeof asset.currency === 'string' ? asset.currency : 'EUR'
    return {
      name: valueToDisplay(asset.name),
      number: valueToDisplay(asset.number),
      category: valueToDisplay(asset.categoryLabel ?? asset.category),
      status: accountingValue(t, asset.status) ?? '—',
      cost: formatCents(asset.cost, currency, locale),
      bookValue: formatCents(asset.bookValue, currency, locale),
    }
  })

  return (
    <ListResult
      title={t(ASSET_UI.assets)}
      emptyText={t(ASSET_UI.emptyAssets)}
      items={items}
      primaryKey="name"
      secondaryKey="bookValue"
      detailKeys={['number', 'category', 'status', 'cost']}
      detailLabels={{
        number: t(ASSET_UI.number),
        category: t(ASSET_UI.category),
        status: t(ASSET_UI.status),
        cost: t(ASSET_UI.cost),
      }}
    />
  )
}
