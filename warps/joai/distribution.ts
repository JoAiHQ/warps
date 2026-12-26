import { createDefaultAppDistribution } from '../distribution'

const RAW_JOAI_IMAGES = 'https://raw.githubusercontent.com/JoAiHQ/warps/refs/heads/main/warps/joai/images'

export const distribution = createDefaultAppDistribution({
  install: {
    summary:
      'JoAi brings your AI agents, contacts, tasks, reminders, memories, content, Studio and business apps into ChatGPT, Claude, Cursor and other MCP clients through one secure hosted MCP server.',
    examplePrompts: [
      'Show my open tasks and create a reminder for tomorrow.',
      'Find a contact and add a follow-up note.',
      'Search my JoAi memories and summarize what my agent knows.',
    ],
    usageNotes: [
      'Connect once and choose your team and agent during OAuth.',
      'All available JoAi app actions are exposed as MCP tools; installed native apps determine which tools are enabled for your team.',
      'Sensitive writes still require JoAi approval.',
    ],
    authPrerequisites: [
      'JoAi OAuth login with a team and agent selection.',
      'Some tools additionally require the relevant native app or provider credentials configured in JoAi.',
    ],
  },
  review: {
    screenshots: [
      `${RAW_JOAI_IMAGES}/digest-weekly-email.png`,
      `${RAW_JOAI_IMAGES}/memory-create.png`,
      `${RAW_JOAI_IMAGES}/reminder-create.png`,
    ],
    reviewerNotes: [
      'Official JoAi MCP app exposing JoAi platform actions to ChatGPT: contacts, tasks, reminders, memories, content, Studio, e-commerce, bookings, analytics and more.',
      'OAuth selects the JoAi team and agent context; sensitive writes return pending approvals inside JoAi.',
    ],
    testPrompts: [
      'List the JoAi tools available for tasks, reminders and contacts.',
      'Show my open tasks and create a reminder for tomorrow.',
      'Search my JoAi memories and summarize what my agent knows.',
    ],
    demoFlow:
      'Connect https://cortex.joai.ai/mcp/apps/joai, sign in with JoAi OAuth, select a team and agent, then ask for open tasks, create a reminder, or search memories.',
    credentialsReference:
      'Use your JoAi account through OAuth. Test the official JoAi app with a demo team and agent; provider credentials for individual tools are configured inside JoAi.',
  },
})
