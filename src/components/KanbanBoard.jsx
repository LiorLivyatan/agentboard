import { DndContext, PointerSensor, useSensor, useSensors } from '@dnd-kit/core'
import Column from './Column'
import { COLUMNS } from '../data/initialData'

export default function KanbanBoard({ cards, moveCard }) {
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 4 } })
  )

  function handleDragEnd(event) {
    const { active, over } = event
    if (!over) return

    // ⚠️ BUG #3: compares card id to column id — they never match, so nothing moves
    // The card visually snaps back to its original column
    // Correct code: moveCard(active.id, over.id)
    if (active.id === over.id) {
      moveCard(active.id, over.id)
    }
  }

  return (
    <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
      <div className="flex gap-3 overflow-x-auto px-6 pt-5 pb-4 min-h-[420px]">
        {COLUMNS.map(column => (
          <Column
            key={column.id}
            column={column}
            cards={cards.filter(c => c.columnId === column.id)}
          />
        ))}
      </div>
    </DndContext>
  )
}
