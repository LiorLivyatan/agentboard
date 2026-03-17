import { useEffect, useRef } from 'react'
import { ScrollArea } from '@/components/ui/scroll-area'
import { AGENTS } from '../data/initialData'

// ⚠️ BUG #4: When timestamp is a function reference (Date.now without ()),
// Date.now() - timestamp = NaN → seconds = NaN → isNaN check returns "0s ago"
function timeAgo(timestamp) {
  const seconds = Math.floor((Date.now() - timestamp) / 1000)
  if (isNaN(seconds) || seconds < 60) return `${seconds || 0}s ago`
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`
  return `${Math.floor(seconds / 3600)}h ago`
}

export default function ActivityFeed({ activity }) {
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [activity])

  return (
    <div className="border border-border rounded-xl p-4 mt-4 bg-card">
      <p className="text-[11px] font-medium text-muted-foreground uppercase tracking-widest mb-3">
        Activity Feed
      </p>

      {activity.length === 0 ? (
        <p className="text-sm text-muted-foreground">Waiting for agent activity…</p>
      ) : (
        <ScrollArea className="h-28">
          <div className="space-y-1.5 pr-3">
            {activity.map(entry => {
              const agent = AGENTS.find(a => a.id === entry.agentId)
              return (
                <div key={entry.id} className="flex items-start gap-2 text-xs text-muted-foreground">
                  <span className="mt-px">{agent?.emoji ?? '🤖'}</span>
                  <span className="flex-1 leading-snug">
                    <span className="text-foreground font-medium">{entry.agentId}</span>{' '}
                    {entry.action}
                  </span>
                  <span className="text-muted-foreground/40 whitespace-nowrap tabular-nums">
                    {timeAgo(entry.timestamp)}
                  </span>
                </div>
              )
            })}
            <div ref={bottomRef} />
          </div>
        </ScrollArea>
      )}
    </div>
  )
}
