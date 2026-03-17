import { useEffect, useRef } from 'react'
import { AGENTS } from '../data/initialData'

const WORKFLOW_COLUMNS = ['backlog', 'in-progress', 'review', 'done']

const AGENT_COLUMNS = {
  'web-agent':    ['backlog', 'in-progress'],
  'writer-agent': ['in-progress', 'review'],
  'dev-agent':    ['review', 'done'],
}

function nextColumn(columnId) {
  const idx = WORKFLOW_COLUMNS.indexOf(columnId)
  if (idx === -1 || idx === WORKFLOW_COLUMNS.length - 1) return null
  return WORKFLOW_COLUMNS[idx + 1]
}

function rand(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

export default function useAgentSimulator({ cards, moveCard, addActivity }) {
  const cardsRef = useRef(cards)
  useEffect(() => { cardsRef.current = cards }, [cards])

  useEffect(() => {
    const cleanups = []

    AGENTS.forEach((agent, i) => {
      function tick() {
        const owned = AGENT_COLUMNS[agent.id]
        const candidates = cardsRef.current.filter(
          c => owned.includes(c.columnId) && c.columnId !== 'done'
        )
        if (!candidates.length) return

        const card = candidates[Math.floor(Math.random() * candidates.length)]
        const target = nextColumn(card.columnId)
        if (!target) return

        moveCard(card.id, target)
        const label = WORKFLOW_COLUMNS.find(c => c === target) || target
        addActivity(agent.id, `moved "${card.title.slice(0, 38)}…" → ${label}`)
      }

      // Stagger agents so they don't all fire at once
      const initialDelay = rand(4000, 9000) + i * 2000
      let intervalId

      const timeoutId = setTimeout(() => {
        tick()
        intervalId = setInterval(tick, rand(9000, 15000))
      }, initialDelay)

      cleanups.push(() => {
        clearTimeout(timeoutId)
        if (intervalId) clearInterval(intervalId)
      })
    })

    return () => cleanups.forEach(fn => fn())
  }, [moveCard, addActivity])
}
