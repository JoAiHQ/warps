// @vitest-environment node
import { readdirSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { WarpValidator, type Warp } from '@joai/warps'
import { describe, expect, it } from 'vitest'

const warpsDir = __dirname
const files = readdirSync(warpsDir)
  .filter((file) => file.endsWith('.json'))
  .sort()

const load = (file: string) => JSON.parse(readFileSync(resolve(warpsDir, file), 'utf8')) as Warp

describe('cloudflare warps', () => {
  it('passes the warp SDK validator for every warp', async () => {
    const validator = new WarpValidator({ env: 'mainnet' })

    for (const file of files) {
      const result = await validator.validate(load(file))
      expect(result.errors, file).toEqual([])
    }
  })

  it('supports MX priority on create and update', () => {
    for (const file of ['dns-record-create.json', 'dns-record-update.json']) {
      const input = load(file).actions[0].inputs?.find((entry) => entry.as === 'priority')
      expect(input, file).toMatchObject({ type: 'number', position: 'payload:priority' })
      expect(input?.required, file).toBeUndefined()
    }

    const update = load('dns-record-update.json').actions[0] as { destination?: { method?: string } }
    expect(update.destination?.method).toBe('PUT')
  })

  it('passes list filters as QUERIES, since query positions are ignored by the executor', () => {
    for (const [file, expected] of [
      ['zone-list.json', { name: 'vienna.digital', per_page: '50', page: '2' }],
      ['dns-record-list.json', { type: 'TXT', name: '_dmarc.vienna.digital', page: '1', per_page: '100' }],
    ] as const) {
      const inputs = load(file).actions[0].inputs ?? []
      const queries = inputs.find((entry) => entry.as === 'QUERIES')

      expect(queries, file).toMatchObject({ source: 'hidden', default: '{}' })
      expect(inputs.filter((entry) => JSON.stringify(entry).includes('"position":"query:')), file).toEqual([])

      const expression = queries?.modifier?.replace(/^transform:/, '') ?? ''
      const bag = Object.fromEntries(inputs.filter((entry) => entry.as && entry.as !== 'QUERIES').map((entry) => [entry.as, undefined]))
      const value = new Function('value', 'inputs', `return (${expression})(value, inputs)`)('{}', { ...bag, ...expected })

      expect(JSON.parse(value), file).toEqual(expected)
    }
  })
})
