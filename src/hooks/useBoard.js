import { useState, useCallback } from 'react'
import { INITIAL_CARDS } from '../data/initialData'

const STORAGE_KEY = 'agentboard_cards'

function loadCards() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : INITIAL_CARDS
  } catch {
    return INITIAL_CARDS
  }
}

function saveCards(cards) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cards))
}

export default function useBoard() {
  const [cards, setCards] = useState(loadCards)
  const [activity, setActivity] = useState([])

  const moveCard = useCallback((cardId, targetColumnId) => {
    setCards(prev => {
      const updated = prev.map(card =>
        card.id === cardId ? { ...card, columnId: targetColumnId } : card
      )
      saveCards(updated)
      return updated
    })
  }, [])

  const addActivity = useCallback((agentId, action) => {
    setActivity(prev => [
      // ⚠️ BUG #4: Date.now is referenced but not called (missing parentheses)
      // This stores a function reference instead of a timestamp number
      { id: crypto.randomUUID(), agentId, action, timestamp: Date.now },
      ...prev.slice(0, 49),
    ])
  }, [])

  const resetBoard = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY)
    setCards(INITIAL_CARDS)
    setActivity([])
  }, [])

  return { cards, activity, moveCard, addActivity, resetBoard }
}
