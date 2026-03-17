import useBoard from './hooks/useBoard'
import useAgentSimulator from './hooks/useAgentSimulator'
import Header from './components/Header'
import KanbanBoard from './components/KanbanBoard'
import ActivityFeed from './components/ActivityFeed'
import { AGENTS } from './data/initialData'

export default function App() {
  const { cards, activity, moveCard, addActivity, resetBoard } = useBoard()

  useAgentSimulator({ cards, moveCard, addActivity })

  const activeAgentCount = AGENTS.filter(agent =>
    cards.some(c => c.agentId === agent.id && !['done', 'backlog', 'bug-reports'].includes(c.columnId))
  ).length

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header agentCount={activeAgentCount} onReset={resetBoard} />
      <main className="flex-1 flex flex-col">
        <KanbanBoard cards={cards} moveCard={moveCard} />
        <div className="px-6 pb-6">
          <ActivityFeed activity={activity} />
        </div>
      </main>
    </div>
  )
}
