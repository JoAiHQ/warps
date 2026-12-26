import React, { useEffect, useMemo, useState } from 'react'
import ReactDOM from 'react-dom/client'
import { App, useAppContext } from '../../../ui/lib/components'
import { EmptyMessageSkeleton } from '../../../ui/lib/skeletons'
import { ProposalCard } from './ProposalCard'
import { extractProposal, extractTeam, type ProposalView, type TeamBranding } from './helpers'

type ProposalCreateInputs = {
  team?: string
  contactId?: string
  contact?: Record<string, unknown>
  title?: string
  items?: unknown
}

function Main() {
  const { data, inputs, executeWarp, locale } = useAppContext<Record<string, unknown>, ProposalCreateInputs>()

  const view = useMemo(
    () => extractProposal(data, inputs as Record<string, unknown> | undefined),
    [data, inputs],
  )
  const previewTeam = useMemo(() => {
    const top = data && typeof data === 'object' ? (data as Record<string, unknown>) : null
    return extractTeam(top?.teamData ?? top?._team)
  }, [data])

  const [team, setTeam] = useState<TeamBranding | null>(previewTeam)
  const [fetchedProposal, setFetchedProposal] = useState<ProposalView | null>(null)
  const isDev = typeof window !== 'undefined' && Boolean((window as any).WARP_CONFIG || (window as any).WARP_INPUTS)
  const teamSlug = view.teamSlug ?? (typeof inputs?.team === 'string' && inputs.team.trim() ? inputs.team.trim() : null)

  useEffect(() => {
    if (previewTeam) setTeam(previewTeam)
  }, [previewTeam])

  useEffect(() => {
    if (isDev || previewTeam) return
    let active = true
    const args = teamSlug ? { slug: teamSlug, team: teamSlug } : {}
    executeWarp('joai-team-get', args)
      .then((result) => {
        if (!active) return
        const next = extractTeam(result)
        if (next) setTeam(next)
      })
      .catch(() => {})
    return () => {
      active = false
    }
  }, [executeWarp, isDev, previewTeam, teamSlug])

  useEffect(() => {
    if (isDev || !view.id || (view.items.length > 0 && view.contact)) return
    let active = true
    const args = { proposal: view.id, ...(teamSlug ? { team: teamSlug } : {}) }
    executeWarp('joai-proposal-get', args)
      .then((result) => {
        if (!active) return
        setFetchedProposal(extractProposal(result, inputs as Record<string, unknown> | undefined))
      })
      .catch(() => {})
    return () => {
      active = false
    }
  }, [executeWarp, inputs, isDev, teamSlug, view.contact, view.id, view.items.length])

  if (!data) return <EmptyMessageSkeleton />

  const merged: ProposalView = fetchedProposal
    ? {
        ...view,
        ...fetchedProposal,
        items: fetchedProposal.items.length > 0 ? fetchedProposal.items : view.items,
        contact: fetchedProposal.contact ?? view.contact,
        shareUrl: fetchedProposal.shareUrl ?? view.shareUrl,
        title: fetchedProposal.title ?? view.title,
        id: fetchedProposal.id ?? view.id,
        teamSlug: fetchedProposal.teamSlug ?? view.teamSlug,
      }
    : view

  return <ProposalCard view={merged} team={team} locale={team?.locale ?? locale} />
}

const rootElement = document.getElementById('root')
if (rootElement) {
  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <App>
        <Main />
      </App>
    </React.StrictMode>,
  )
}
