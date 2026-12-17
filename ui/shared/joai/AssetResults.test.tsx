import React from 'react'
import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { AppContext } from '../../lib/components'
import { createTranslator } from '../../lib/i18n'
import { AssetRegisterResult } from './AssetRegisterResult'
import { DepreciationPreviewResult } from './DepreciationPreviewResult'
import { DepreciationRunResult } from './DepreciationRunResult'
import { DisposalPreviewResult } from './DisposalPreviewResult'
import { FixedAssetResult } from './FixedAssetResult'
import { FixedAssetsListResult } from './FixedAssetsListResult'

function renderWithData(ui: React.ReactNode, data: unknown, locale = 'en') {
  return render(
    <AppContext.Provider value={{ data, copyToClipboard: vi.fn(), locale, t: createTranslator(locale) } as any}>
      {ui}
    </AppContext.Provider>,
  )
}

describe('FixedAssetsListResult', () => {
  it('lists assets with formatted book values', () => {
    renderWithData(<FixedAssetsListResult />, {
      FIXED_ASSETS: [
        { id: 'a1', number: 'ANL-0001', name: 'MacBook Pro', category: 'hardware', categoryLabel: 'Hardware & IT', status: 'active', cost: 240000, bookValue: 173340, currency: 'EUR' },
      ],
    })

    expect(screen.getByText('Assets (1)')).toBeInTheDocument()
    expect(screen.getByText('MacBook Pro')).toBeInTheDocument()
    expect(screen.getByText('Hardware & IT')).toBeInTheDocument()
    expect(screen.getAllByText(/1,733\.40/).length).toBeGreaterThan(0)
  })

  it('renders the empty state', () => {
    renderWithData(<FixedAssetsListResult />, { FIXED_ASSETS: [] })
    expect(screen.getByText('No assets yet.')).toBeInTheDocument()
  })
})

describe('FixedAssetResult', () => {
  it('renders KPIs and schedule, and warns about a missing acquisition link', () => {
    renderWithData(<FixedAssetResult />, {
      FIXED_ASSET: {
        id: 'a1', number: 'ANL-0001', name: 'MacBook Pro', categoryLabel: 'Hardware & IT', status: 'active',
        acquiredOn: '2026-03-15', cost: 240000, bookValue: 173340, cumulativeDepreciation: 66660, annualDepreciation: 66660,
        currency: 'EUR', depreciationMethod: 'linear', warnings: ['no_acquisition_entry'],
        schedule: [{ fiscalYear: 2026, amount: 66660, cumulative: 66660, bookValue: 173340, status: 'booked' }],
      },
    })

    expect(screen.getByText('MacBook Pro')).toBeInTheDocument()
    expect(screen.getByText('Not linked to an acquisition booking.')).toBeInTheDocument()
    expect(screen.getByText('Depreciation schedule')).toBeInTheDocument()
    expect(screen.getAllByText(/666\.60/).length).toBeGreaterThan(0)
  })

  it('renders German labels', () => {
    renderWithData(<FixedAssetResult />, {
      FIXED_ASSET: { id: 'a1', number: 'ANL-0001', name: 'Laptop', categoryLabel: 'Hardware', status: 'disposed', cost: 240000, bookValue: 0, cumulativeDepreciation: 240000, annualDepreciation: 0, currency: 'EUR', schedule: [] },
    }, 'de')

    expect(screen.getByText('Kumulierte AfA')).toBeInTheDocument()
    expect(screen.getByText('Abgegangen')).toBeInTheDocument()
  })
})

describe('DepreciationPreviewResult', () => {
  it('renders rows, totals and blockers', () => {
    renderWithData(<DepreciationPreviewResult />, {
      DEPRECIATION_PREVIEW: {
        fiscalYear: 2026, total: 66660,
        rows: [{ assetId: 'a1', number: 'ANL-0001', name: 'MacBook', categoryLabel: 'Hardware & IT', amount: 66660, bookValue: 173340, status: 'planned' }],
        blockers: [{ code: 'period_locked', message: 'The fiscal year 2026 is locked.' }],
        run: null,
      },
    })

    expect(screen.getByText(/Depreciation 2026/)).toBeInTheDocument()
    expect(screen.getByText('Blockers')).toBeInTheDocument()
    expect(screen.getByText('The fiscal year 2026 is locked.')).toBeInTheDocument()
    expect(screen.getAllByText(/666\.60/).length).toBeGreaterThan(0)
  })

  it('renders the empty state', () => {
    renderWithData(<DepreciationPreviewResult />, { DEPRECIATION_PREVIEW: { fiscalYear: 2026, total: 0, rows: [], blockers: [], run: null } })
    expect(screen.getByText('No depreciation to book for this year.')).toBeInTheDocument()
  })
})

describe('DepreciationRunResult', () => {
  it('renders a booked run and its entry', () => {
    renderWithData(<DepreciationRunResult />, {
      DEPRECIATION_RUN: {
        id: 'r1', fiscalYear: 2026, status: 'booked', total: 66660,
        rows: [{ assetId: 'a1', number: 'ANL-0001', name: 'MacBook', amount: 66660 }],
        entry: { text: 'Depreciation 2026', bookedAt: '2026-12-31' },
      },
    }, 'de')

    expect(screen.getByText(/AfA 2026/)).toBeInTheDocument()
    expect(screen.getByText(/Verbucht/)).toBeInTheDocument()
    expect(screen.getByText('MacBook')).toBeInTheDocument()
    expect(screen.getByText('Buchung')).toBeInTheDocument()
  })
})

describe('DisposalPreviewResult', () => {
  it('renders KPIs, lines and blockers', () => {
    renderWithData(<DisposalPreviewResult />, {
      DISPOSAL_PREVIEW: {
        disposedOn: '2026-09-20', proceeds: 240000, vat: 40000, netProceeds: 200000, bookValue: 193338,
        finalDepreciation: 46662, gainLoss: 66662, currency: 'EUR', ready: true, blockers: [],
        lines: [
          { accountCode: 'AFA', accountName: 'Abschreibung', debit: 46662, credit: 0 },
          { accountCode: 'ANLBET', accountName: 'Betriebsausstattung', debit: 0, credit: 193338 },
        ],
      },
    })

    expect(screen.getByText('Disposal')).toBeInTheDocument()
    expect(screen.getByText(/Ready to book/)).toBeInTheDocument()
    expect(screen.getByText('Betriebsausstattung')).toBeInTheDocument()
    expect(screen.getAllByText(/666\.62/).length).toBeGreaterThan(0)
  })
})

describe('AssetRegisterResult', () => {
  it('renders movements, reconciliation and German labels', () => {
    renderWithData(<AssetRegisterResult />, {
      ASSET_REGISTER: {
        fiscalYear: 2026, currency: 'EUR',
        totals: { closingCost: 368000, depreciation: 87158, closingBookValue: 173340 },
        reconciliation: { matches: true },
        categories: [{ key: 'hardware', label: 'Hardware & IT', additions: 240000, depreciation: 66660, closingBookValue: 173340 }],
        assets: [{ number: 'ANL-0001', name: 'MacBook', depreciation: 66660, closingBookValue: 173340 }],
      },
    }, 'de')

    expect(screen.getByText(/Anlagenverzeichnis 2026/)).toBeInTheDocument()
    expect(screen.getByText('Verzeichnis stimmt mit dem Journal überein')).toBeInTheDocument()
    expect(screen.getByText('Hardware & IT')).toBeInTheDocument()
    expect(screen.getAllByText(/1\.733,40/).length).toBeGreaterThan(0)
  })
})
