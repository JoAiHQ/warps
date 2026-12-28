import { asRecord, extractList, formatCents, formatDateOnly, pickValue } from '../../../ui/shared/joai'

export type ProposalSnapshot = {
  name?: string | null
  description?: string | null
  price?: number | null
}

export type ProposalItem = {
  id?: string
  type?: string
  required?: boolean
  quantity?: number
  minimumTermDays?: number | null
  choiceGroup?: string | null
  subtotal?: number
  pricingModel?: string
  snapshot?: ProposalSnapshot | null
}

export type ProposalContact = {
  id?: string
  name?: string | null
  company?: string | null
  email?: string | null
  avatar?: string | null
}

export type ProposalView = {
  id: string | null
  title: string | null
  shareUrl: string | null
  status: string | null
  priceMode: string | null
  validUntil: string | null
  quoteId: string | null
  objective: string | null
  locale: string | null
  teamSlug: string | null
  contact: ProposalContact | null
  items: ProposalItem[]
}

export type TeamBranding = {
  name: string | null
  slug: string | null
  logoUrl: string | null
  accentColor: string | null
  currency: string
  locale: string | null
}

const text = (value: unknown): string | null => {
  if (typeof value === 'string' && value.trim()) return value.trim()
  if (typeof value === 'number') return String(value)
  return null
}

const recordText = (record: Record<string, unknown> | null | undefined, keys: string[]): string | null => text(pickValue(record, keys))

const normalizeItems = (value: unknown): ProposalItem[] =>
  extractList<Record<string, unknown>>(value)
    .map((item) => {
      const snapshot = asRecord(item.snapshot)
      return {
        id: text(item.id) ?? undefined,
        type: text(item.type) ?? undefined,
        required: Boolean(item.required),
        quantity: typeof item.quantity === 'number' ? item.quantity : Number(item.quantity) || 1,
        minimumTermDays: typeof item.minimumTermDays === 'number' ? item.minimumTermDays : null,
        choiceGroup: text(item.choiceGroup),
        subtotal: typeof item.subtotal === 'number' ? item.subtotal : undefined,
        pricingModel: text(item.pricingModel) ?? undefined,
        snapshot: snapshot
          ? {
              name: text(snapshot.name),
              description: text(snapshot.description),
              price: typeof snapshot.price === 'number' ? snapshot.price : undefined,
            }
          : null,
      } satisfies ProposalItem
    })

const normalizeContact = (value: unknown): ProposalContact | null => {
  const contact = asRecord(value)
  if (!contact) return null
  return {
    id: text(contact.id) ?? undefined,
    name: text(contact.name),
    company: text(contact.company),
    email: text(contact.email),
    avatar: text(contact.avatar),
  }
}

export function extractProposal(data: unknown, inputs?: Record<string, unknown>): ProposalView {
  const top = asRecord(data) ?? {}
  const raw =
    asRecord(asRecord(top._DATA)?.data) ??
    asRecord(top.data) ??
    asRecord(top.proposal) ??
    asRecord(top.PROPOSAL) ??
    top

  const items = normalizeItems(raw.items ?? top.items)
  const contact = normalizeContact(raw.contact ?? top.contact ?? inputs?.contact)
  const teamSlug = recordText(raw, ['team', 'teamSlug']) ?? recordText(top, ['team', 'teamSlug', 'TEAM']) ?? recordText(inputs, ['team'])

  return {
    id: recordText(raw, ['id']) ?? recordText(top, ['id', 'PROPOSAL_ID']),
    title: recordText(raw, ['title']) ?? recordText(top, ['title', 'PROPOSAL_TITLE']),
    shareUrl: recordText(raw, ['shareUrl']) ?? recordText(top, ['shareUrl', 'SHARE_URL']),
    status: recordText(raw, ['status']) ?? recordText(top, ['status', 'STATUS']),
    priceMode: recordText(raw, ['priceMode']),
    validUntil: recordText(raw, ['validUntil']),
    quoteId: recordText(raw, ['quoteId']) ?? recordText(top, ['quoteId', 'QUOTE_ID']),
    objective: recordText(raw, ['objective']),
    locale: recordText(raw, ['locale']),
    teamSlug,
    contact,
    items,
  }
}

export function extractTeam(data: unknown): TeamBranding | null {
  const top = asRecord(data)
  if (!top) return null
  const team = asRecord(top.team) ?? asRecord(asRecord(top._DATA)?.data) ?? asRecord(top.data) ?? top
  if (!team) return null
  const meta = asRecord(team.meta)
  const branding = asRecord(meta?.branding) ?? asRecord(team.branding)
  const name = recordText(team, ['name']) ?? recordText(asRecord(branding), ['name'])
  const slug = recordText(team, ['slug'])
  const logoUrl = recordText(team, ['logo']) ?? recordText(branding, ['logo'])
  const accentColor = recordText(branding, ['accent']) ?? recordText(team, ['accent'])
  const currency = recordText(meta, ['currency']) ?? 'EUR'
  const locale = recordText(team, ['locale'])
  if (!name && !slug && !logoUrl && !accentColor) return null
  return {
    name,
    slug,
    logoUrl,
    accentColor,
    currency: /^[A-Za-z]{3}$/.test(currency) ? currency.toUpperCase() : 'EUR',
    locale,
  }
}

export function normalizeHexColor(value: string | null | undefined, fallback = '#18181b'): string {
  if (!value) return fallback
  const trimmed = value.trim()
  if (/^#[0-9a-fA-F]{6}$/.test(trimmed)) return trimmed
  if (/^#[0-9a-fA-F]{3}$/.test(trimmed)) {
    return `#${trimmed
      .slice(1)
      .split('')
      .map((char) => char + char)
      .join('')}`
  }
  return fallback
}

export function alphaColor(hex: string, alpha: number): string {
  const normalized = normalizeHexColor(hex)
  const r = parseInt(normalized.slice(1, 3), 16)
  const g = parseInt(normalized.slice(3, 5), 16)
  const b = parseInt(normalized.slice(5, 7), 16)
  return `rgba(${r}, ${g}, ${b}, ${Math.max(0, Math.min(1, alpha))})`
}

export function contrastTextColor(hex: string): string {
  const normalized = normalizeHexColor(hex)
  const r = parseInt(normalized.slice(1, 3), 16)
  const g = parseInt(normalized.slice(3, 5), 16)
  const b = parseInt(normalized.slice(5, 7), 16)
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255
  if (luminance <= 0.16) return '#ffffff'
  const dark = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255
  return dark > 0.6 ? '#111111' : '#ffffff'
}

export function formatItemPrice(item: ProposalItem, currency: string, locale: string): string | null {
  const cents =
    typeof item.subtotal === 'number'
      ? item.subtotal
      : typeof item.snapshot?.price === 'number'
        ? item.snapshot.price * (item.quantity ?? 1)
        : null
  if (cents === null) return null
  const formatted = formatCents(cents, currency, locale) ?? `${(cents / 100).toFixed(2)} ${currency}`
  return formatted
}

export function pricingPeriodSuffix(pricingModel: string | undefined, isDe: boolean): string | null {
  switch (pricingModel) {
    case 'weekly':
      return isDe ? '/ Woche' : '/ week'
    case 'biweekly':
      return isDe ? '/ 2 Wochen' : '/ 2 weeks'
    case 'monthly':
      return isDe ? '/ Monat' : '/ month'
    case 'quarterly':
      return isDe ? '/ Quartal' : '/ quarter'
    case 'yearly':
      return isDe ? '/ Jahr' : '/ year'
    case 'per-run':
      return isDe ? '/ Lauf' : '/ run'
    default:
      return null
  }
}

export function proposalStatusLabel(status: string | null, isDe: boolean): { label: string; tone: 'accent' | 'muted' | 'danger' } {
  switch (status) {
    case 'draft':
      return { label: isDe ? 'Entwurf' : 'Draft', tone: 'muted' }
    case 'sent':
      return { label: isDe ? 'Bereit zum Teilen' : 'Ready to share', tone: 'accent' }
    case 'converted':
      return { label: isDe ? 'Angenommen' : 'Accepted', tone: 'accent' }
    case 'expired':
      return { label: isDe ? 'Abgelaufen' : 'Expired', tone: 'danger' }
    case 'archived':
      return { label: isDe ? 'Archiviert' : 'Archived', tone: 'muted' }
    default:
      return { label: isDe ? 'Angebot' : 'Proposal', tone: 'muted' }
  }
}

export function proposalEffectiveStatus(view: ProposalView, isDe: boolean): string | null {
  if (!view.status) return null
  if (view.status === 'sent' && view.validUntil) {
    const date = new Date(`${view.validUntil}T23:59:59`)
    if (!Number.isNaN(date.getTime()) && date.getTime() < Date.now()) return 'expired'
  }
  return view.status
}

export function displayDate(value: string | null, locale: string): string | null {
  if (!value) return null
  return formatDateOnly(value, locale) ?? value
}

export function contactName(contact: ProposalContact | null): string | null {
  if (!contact) return null
  return contact.company?.trim() || contact.name?.trim() || null
}
