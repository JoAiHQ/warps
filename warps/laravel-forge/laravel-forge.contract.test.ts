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

describe('laravel forge warps', () => {
  it('passes the warp SDK validator for every warp', async () => {
    const validator = new WarpValidator({ env: 'mainnet' })

    for (const file of files) {
      const result = await validator.validate(load(file))
      expect(result.errors, file).toEqual([])
    }
  }, 60000)

  it('authenticates every request with the Laravel Forge API token secret', () => {
    for (const file of files) {
      const warp = load(file)
      const vars = (warp as any).vars ?? {}
      expect(vars.API_TOKEN, file).toMatch(/^env:LARAVEL_FORGE_API_TOKEN\|/)
      const destination = (warp.actions[0] as any).destination
      expect(destination.headers.Authorization, file).toBe('Bearer {{API_TOKEN}}')
      expect(destination.url, file).toMatch(/^INJECT:API_BASE\//)
    }
  })

  it('exposes only the curated Forge operations', () => {
    expect(files.length).toBe(20)
    expect(files).toContain('organization-list.json')
    expect(files).toContain('server-list.json')
    expect(files).toContain('site-list-all.json')
    expect(files).toContain('site-deployment-create.json')
    expect(files).toContain('site-deployment-log-get.json')
    expect(files).toContain('site-command-create.json')
    expect(files).toContain('site-command-output-get.json')
    expect(files).toContain('site-domain-certificate-list.json')
    expect(files).not.toContain('server-delete.json')
    expect(files).not.toContain('site-environment-update.json')
    expect(files).not.toContain('team-member-delete.json')
  })
})
