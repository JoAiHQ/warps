import { AppMcpFactory, AppMcpManifest } from './types'

const DEFAULT_MCP_MANIFEST: AppMcpManifest = {
  prefersBorder: true,
  csp: {
    connectDomains: ['https://api.joai.ai', 'https://cortex.joai.ai'],
    resourceDomains: ['https://joai.ai'],
    frameDomains: [],
    baseUriDomains: [],
  },
}

export function createDefaultAppMcp(
  overrides?: Partial<AppMcpManifest>,
): AppMcpFactory {
  const merged: AppMcpManifest = {
    ...DEFAULT_MCP_MANIFEST,
    ...overrides,
    csp: {
      ...DEFAULT_MCP_MANIFEST.csp,
      ...overrides?.csp,
    },
  }
  return () => merged
}
