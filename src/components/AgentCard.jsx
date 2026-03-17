import { useEffect, useState } from 'react'
import { useDraggable } from '@dnd-kit/core'
import { CSS } from '@dnd-kit/utilities'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { AGENTS } from '../data/initialData'

export default function AgentCard({ card }) {
  const agent = AGENTS.find(a => a.id === card.agentId)
  const [progress, setProgress] = useState(card.progress ?? 0)

  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: card.id,
  })

  const style = {
    transform: CSS.Translate.toString(transform),
    opacity: isDragging ? 0.4 : 1,
    zIndex: isDragging ? 50 : undefined,
  }

  useEffect(() => {
    if (!card.agentId || card.columnId === 'done' || card.columnId === 'bug-reports') return

    const id = setInterval(() => {
      setProgress(prev => {
        // ⚠️ BUG #2: capped at 60 instead of 100 — progress bar never finishes
        if (prev >= 60) {
          clearInterval(id)
          return prev
        }
        return Math.min(prev + Math.random() * 4, 60)
      })
    }, 1200)

    return () => clearInterval(id)
  }, [card.agentId, card.columnId])

  const isBugReport = card.columnId === 'bug-reports'

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className={[
        'rounded-lg border p-3 mb-2 cursor-grab active:cursor-grabbing select-none transition-colors',
        isBugReport
          ? 'border-red-900/40 bg-red-950/20 hover:border-red-800/60'
          : 'border-border bg-card hover:border-border/60',
      ].join(' ')}
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <p className="text-sm font-medium text-foreground leading-snug">{card.title}</p>
        {agent && (
          <span className="text-base flex-shrink-0 mt-px" title={agent.name}>
            {agent.emoji}
          </span>
        )}
      </div>

      {card.tags.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-2">
          {card.tags.map(tag => (
            <Badge key={tag} variant="secondary" className="text-[10px] px-1.5 py-0 h-4">
              {tag}
            </Badge>
          ))}
        </div>
      )}

      {card.agentId && card.columnId !== 'done' && card.columnId !== 'bug-reports' && (
        <Progress value={progress} className="h-0.5 mt-1" />
      )}
    </div>
  )
}
