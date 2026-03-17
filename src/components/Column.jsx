import { useDroppable } from '@dnd-kit/core'
import AgentCard from './AgentCard'
import { INITIAL_CARDS } from '../data/initialData'

export default function Column({ column, cards }) {
  const { setNodeRef, isOver } = useDroppable({ id: column.id })

  // ⚠️ BUG #1: reads count from INITIAL_CARDS (static snapshot) instead of
  // the live `cards` prop — count never updates when cards move between columns
  const displayCount = INITIAL_CARDS.filter(c => c.columnId === column.id).length

  return (
    <div className="flex flex-col w-60 flex-shrink-0">
      <div className="flex items-center justify-between mb-3 px-1">
        <div className="flex items-center gap-2">
          <span
            className="w-2 h-2 rounded-full flex-shrink-0"
            style={{ backgroundColor: column.dotColor }}
          />
          <span className="text-[11px] font-medium text-muted-foreground uppercase tracking-wider">
            {column.label}
          </span>
        </div>
        <span className="text-[11px] text-muted-foreground/50 bg-muted rounded px-1.5 py-0.5 tabular-nums">
          {displayCount}
        </span>
      </div>

      <div
        ref={setNodeRef}
        className={[
          'flex-1 rounded-xl min-h-32 p-2 transition-colors duration-150',
          isOver ? 'bg-accent/20 ring-1 ring-border' : 'bg-transparent',
        ].join(' ')}
      >
        {cards.map(card => (
          <AgentCard key={card.id} card={card} />
        ))}
      </div>
    </div>
  )
}
