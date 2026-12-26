import {
  AppDistributionFactory,
  AppDistributionManifest,
  AppDistributionProvider,
  AppDistributionProviderAction,
  AppDistributionProviderConfig,
  WarpbaseBrand,
} from './types'

const JOAI_LEGAL_NOTICE_URL = 'https://legal.vleap.at/general/legal-notice.html'
const JOAI_PRIVACY_URL = 'https://legal.vleap.at/policies/privacy.html'
const JOAI_SUPPORT_URL = 'https://joai.ai'
const JOAI_SUPPORT_EMAIL = 'support@joai.ai'

type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends Array<infer U>
    ? U[]
    : T[K] extends Record<string, unknown>
      ? DeepPartial<T[K]>
      : T[K]
}

function mergeDefined<T extends Record<string, any>>(base: T, overrides?: DeepPartial<T>): T {
  if (!overrides) return base

  const next: Record<string, unknown> = { ...base }

  for (const [key, value] of Object.entries(overrides)) {
    if (value === undefined) continue

    const current = next[key]
    if (
      value &&
      typeof value === 'object' &&
      !Array.isArray(value) &&
      current &&
      typeof current === 'object' &&
      !Array.isArray(current)
    ) {
      next[key] = mergeDefined(current as Record<string, any>, value as DeepPartial<Record<string, any>>)
      continue
    }

    next[key] = value
  }

  return next as T
}

function getBrandDisplayName(brandName: string, brand: WarpbaseBrand | null): string {
  const runtimeName = brand?.info?.name
  if (typeof runtimeName === 'string' && runtimeName.trim()) return runtimeName.trim()

  return brandName
    .split(/[-_]/g)
    .map((part) => (part ? part[0].toUpperCase() + part.slice(1) : part))
    .join(' ')
}

function getAppPageUrl(brandSlug: string): string {
  return `https://joai.ai/en/apps/${brandSlug}`
}

function getPluginName(brandSlug: string): string {
  return brandSlug === 'joai' ? 'joai' : `joai-${brandSlug}`
}

function getMcpUrl(env: string, brandSlug: string): string {
  if (env === 'devnet') return `https://devnet-cortex.joai.ai/mcp/apps/${brandSlug}`
  return `https://cortex.joai.ai/mcp/apps/${brandSlug}`
}

function createCursorMcpInstallLink(mcpUrl: string, pluginName: string): string {
  return `https://cursor.com/en-US/install-mcp?name=${encodeURIComponent(pluginName)}&config=${encodeURIComponent(Buffer.from(JSON.stringify({ url: mcpUrl })).toString('base64'))}`
}

function createAction(type: AppDistributionProviderAction['type'], label: string, value: string): AppDistributionProviderAction {
  return { type, label, value }
}

function createDefaultProviderDistribution(
  provider: AppDistributionProvider,
  brandSlug: string,
  mcpUrl: string,
): AppDistributionProviderConfig {
  const pluginName = getPluginName(brandSlug)
  const appPageUrl = getAppPageUrl(brandSlug)
  const base = {
    enabled: true,
    warpIdentifier: `${provider}-joai-plugin-install`,
    sourceUrl: appPageUrl,
    fallbackUrl: mcpUrl,
    secondaryAction: null,
    notes: [] as string[],
  }

  switch (provider) {
    case 'claude':
      return {
        ...base,
        warpIdentifier: 'anthropic-joai-plugin-install',
        title: 'Claude',
        description: 'Open Claude connector settings and add the MCP URL.',
        primaryAction: createAction('link', 'Open Claude', 'https://claude.ai/settings/connectors'),
      }
    case 'cursor':
      return {
        ...base,
        warpIdentifier: 'cursor-joai-plugin-install',
        title: 'Cursor',
        description: 'Install this app in Cursor with one click.',
        primaryAction: createAction('deeplink', 'Install in Cursor', createCursorMcpInstallLink(mcpUrl, pluginName)),
        notes: ['The one-click install opens Cursor directly with this app prefilled.'],
      }
    case 'openai':
      return {
        ...base,
        warpIdentifier: 'openai-joai-app-connect',
        title: 'ChatGPT',
        description: 'Open ChatGPT Apps settings, enable Developer mode, then create an app with the MCP URL.',
        primaryAction: createAction('link', 'Open ChatGPT apps', 'https://chatgpt.com/#settings/Connectors/Advanced'),
        notes: ['Use Developer mode in Apps settings to add the hosted MCP URL.'],
      }
    case 'grok':
      return {
        ...base,
        title: 'Grok',
        description: 'Open Grok connectors and add the MCP URL as a custom connector.',
        primaryAction: createAction('link', 'Open Grok connectors', 'https://grok.com/connectors'),
      }
    case 'vscode': {
      const installConfig = encodeURIComponent(JSON.stringify({ type: 'http', url: mcpUrl }))
      return {
        ...base,
        title: 'VS Code / Copilot',
        description: 'One-click install opens VS Code with this MCP server prefilled.',
        primaryAction: createAction(
          'link',
          'Install in VS Code',
          `https://vscode.dev/redirect/mcp/install?name=${encodeURIComponent(pluginName)}&config=${installConfig}`,
        ),
      }
    }
    case 'windsurf':
      return {
        ...base,
        title: 'Windsurf / Devin Desktop',
        description: 'Copy the MCP config into Devin Desktop (Windsurf) mcp_config.json.',
        primaryAction: createAction(
          'copy',
          'Copy MCP config',
          JSON.stringify({ mcpServers: { [pluginName]: { serverUrl: mcpUrl } } }),
        ),
      }
    case 'zed':
      return {
        ...base,
        title: 'Zed',
        description: 'Copy the context server into Zed settings.json, then authenticate when prompted.',
        primaryAction: createAction(
          'copy',
          'Copy Zed config',
          JSON.stringify({ context_servers: { [pluginName]: { url: mcpUrl } } }),
        ),
      }
    case 'opencode':
      return {
        ...base,
        title: 'OpenCode',
        description: 'Run this command to add the MCP server globally in OpenCode.',
        primaryAction: createAction('copy', 'Copy OpenCode command', `opencode mcp add ${pluginName} --url ${mcpUrl} --global`),
      }
    case 'cline':
      return {
        ...base,
        title: 'Cline',
        description: 'Run this command to add the remote MCP server in Cline.',
        primaryAction: createAction('copy', 'Copy Cline command', `cline mcp add ${pluginName} ${mcpUrl} --transport http --yes`),
      }
    case 'jetbrains':
      return {
        ...base,
        title: 'JetBrains / Junie',
        description: 'Add this remote MCP server in Junie or JetBrains AI Assistant settings.',
        primaryAction: createAction(
          'copy',
          'Copy JetBrains config',
          JSON.stringify({ mcpServers: { [pluginName]: { url: mcpUrl } } }),
        ),
      }
    case 'antigravity':
      return {
        ...base,
        title: 'Google Antigravity',
        description: 'Run this command to add the remote MCP server to Antigravity.',
        primaryAction: createAction('copy', 'Copy Antigravity command', `agy mcp add --type http ${pluginName} ${mcpUrl}`),
      }
    case 'gemini':
      return {
        ...base,
        title: 'Gemini',
        description: 'Open Gemini Settings → Connected Apps → Add a custom app and paste the MCP URL.',
        primaryAction: createAction('link', 'Open Gemini', 'https://gemini.google.com/app'),
      }
    case 'perplexity':
      return {
        ...base,
        title: 'Perplexity',
        description: 'Open Perplexity Plugins → Add custom → Remote connector and paste the MCP URL.',
        primaryAction: createAction('link', 'Open Perplexity', 'https://www.perplexity.ai/'),
      }
    case 'mistral':
      return {
        ...base,
        title: 'Mistral Vibe',
        description: 'Open Mistral Vibe Connectors → Custom MCP Connector and paste the MCP URL.',
        primaryAction: createAction('link', 'Open Mistral Vibe', 'https://console.mistral.ai/'),
      }
    case 'muse':
      return {
        ...base,
        title: 'Meta Muse',
        description: 'Open Muse Settings → Connectors, or ask Muse to add this MCP URL as a custom connector.',
        primaryAction: createAction('link', 'Open Muse', 'https://muse.ai/'),
      }
    case 'raycast':
      return {
        ...base,
        title: 'Raycast',
        description: 'Run Install MCP Server in Raycast, choose HTTP, and paste the MCP URL with OAuth.',
        primaryAction: createAction('link', 'Open Raycast', 'https://raycast.com/'),
      }
  }
}

function createDefaultManifest(brandName: string, brand: WarpbaseBrand | null, brandSlug: string, env: string): AppDistributionManifest {
  const appName = getBrandDisplayName(brandName, brand)
  const mcpUrl = getMcpUrl(env, brandSlug)

  return {
    install: {
      summary: `Connect ${appName} to ChatGPT, Claude, Cursor, and other MCP clients through JoAi's hosted MCP app server.`,
      examplePrompts: [
        `List the ${appName} tools available in this app.`,
        `Explain what setup or authentication ${appName} needs before I run an action.`,
        `Use ${appName} to help me with the task I describe next.`,
      ],
      usageNotes: [
        'Every listed action becomes an MCP tool when the app server is connected.',
        'Prefer the generated provider plugin when one is available, and fall back to the raw MCP URL otherwise.',
      ],
      authPrerequisites: [
        'Some actions require provider credentials or OAuth on first use.',
      ],
    },
    legal: {
      privacyUrl: JOAI_PRIVACY_URL,
      termsUrl: JOAI_LEGAL_NOTICE_URL,
      supportUrl: JOAI_SUPPORT_URL,
      supportEmail: JOAI_SUPPORT_EMAIL,
    },
    review: {
      screenshots: [],
      reviewerNotes: [
        `This app wraps ${appName}'s public warp actions behind JoAi's hosted MCP app server.`,
        'The generated submission bundle is ready for runtime validation even when marketplace screenshots have not been attached yet.',
      ],
      testPrompts: [
        `List the ${appName} tools available in this app.`,
        `What authentication does ${appName} require before you can use it?`,
        `Use the best ${appName} tool for the task I describe next.`,
      ],
      demoFlow: 'Connect the hosted MCP URL, authenticate if prompted, then call one of the listed app actions.',
      credentialsReference: 'Use the same provider credentials or OAuth flow that the underlying warp actions already require.',
    },
    providers: Object.fromEntries(
      (
        [
          'claude',
          'cursor',
          'openai',
          'grok',
          'vscode',
          'windsurf',
          'zed',
          'opencode',
          'cline',
          'jetbrains',
          'antigravity',
          'gemini',
          'perplexity',
          'mistral',
          'muse',
          'raycast',
        ] as AppDistributionProvider[]
      ).map((provider) => [provider, createDefaultProviderDistribution(provider, brandSlug, mcpUrl)]),
    ) as Record<AppDistributionProvider, AppDistributionProviderConfig>,
  }
}

export function createDefaultAppDistribution(
  overrides?: DeepPartial<AppDistributionManifest>,
): AppDistributionFactory {
  return ({ brandName, brand, brandSlug, env }) => mergeDefined(createDefaultManifest(brandName, brand, brandSlug, env), overrides)
}
