import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

const readWarp = (relativePath: string) =>
  JSON.parse(readFileSync(fileURLToPath(new URL(relativePath, import.meta.url)), 'utf8'))

const inputOf = (warp: any) => warp.actions[0].inputs.find((input: any) => input.as === 'paymentMilestones')

describe('proposal payment milestone warp inputs', () => {
  it.each([
    ['./proposal-create/warp.json'],
    ['./proposal-update.json'],
  ])('%s exposes the optional payment schedule in every locale', (path) => {
    const input = inputOf(readWarp(path))

    expect(input).toMatchObject({ type: 'json', source: 'field', required: false })
    expect(Object.keys(input.description).sort()).toEqual(['de', 'en', 'es', 'fr', 'it', 'ro'])
    expect(input.description.en).toContain('percentageBasisPoints')
    expect(input.description.en).toContain('on_acceptance')

    const localeInput = readWarp(path).actions[0].inputs.find((entry: any) => entry.as === 'locale')
    expect(localeInput).toMatchObject({ type: 'string', source: 'field', required: false })
    expect(localeInput.options).toEqual(['en', 'de', 'fr', 'es', 'ro', 'it'])
    expect(Object.keys(localeInput.description).sort()).toEqual(['de', 'en', 'es', 'fr', 'it', 'ro'])
  })
})
