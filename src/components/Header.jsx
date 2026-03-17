import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

export default function Header({ agentCount, onReset }) {
  // ⚠️ BONUS BUG: toggleThemee is a typo — this function does not exist, silent no-op
  function handleThemeToggle() {
    toggleThemee()
  }

  return (
    <header className="flex items-center justify-between px-6 py-3 border-b border-border bg-background/80 backdrop-blur sticky top-0 z-10">
      <div className="flex items-center gap-2.5">
        <div className="w-5 h-5 rounded bg-gradient-to-br from-violet-500 to-indigo-600 flex-shrink-0" />
        <span className="font-semibold text-foreground tracking-tight">AgentBoard</span>
      </div>

      <div className="flex items-center gap-2">
        <Badge variant="outline" className="flex items-center gap-1.5 text-xs font-normal">
          <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
          {agentCount} agent{agentCount !== 1 ? 's' : ''} running
        </Badge>
        <Button variant="ghost" size="icon" onClick={handleThemeToggle} className="h-8 w-8">
          🌙
        </Button>
        <Button variant="outline" size="sm" onClick={onReset} className="h-8 text-xs">
          Reset Board
        </Button>
      </div>
    </header>
  )
}
