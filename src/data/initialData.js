export const AGENTS = [
  { id: 'web-agent',    name: 'web-agent',    emoji: '🔍', color: '#5e6ad2' },
  { id: 'writer-agent', name: 'writer-agent', emoji: '✍️', color: '#f59e0b' },
  { id: 'dev-agent',    name: 'dev-agent',    emoji: '🔧', color: '#10b981' },
]

export const COLUMNS = [
  { id: 'backlog',      label: 'Backlog',      dotColor: '#555' },
  { id: 'in-progress',  label: 'In Progress',  dotColor: '#5e6ad2' },
  { id: 'review',       label: 'Review',       dotColor: '#f59e0b' },
  { id: 'done',         label: 'Done',         dotColor: '#4ade80' },
  { id: 'bug-reports',  label: 'Bug Reports',  dotColor: '#ef4444' },
]

export const INITIAL_CARDS = [
  // Workflow task cards (10)
  { id: 'c1',  columnId: 'backlog',      title: 'Analyze Q4 market data',             agentId: null,           tags: ['data', 'analysis'], progress: 0 },
  { id: 'c2',  columnId: 'backlog',      title: 'Generate weekly summary report',      agentId: null,           tags: ['report'],            progress: 0 },
  { id: 'c3',  columnId: 'backlog',      title: 'Set up monitoring alerts',            agentId: null,           tags: ['infra'],             progress: 0 },
  { id: 'c4',  columnId: 'in-progress',  title: 'Scrape competitor pricing pages',     agentId: 'web-agent',    tags: ['web'],               progress: 0 },
  { id: 'c5',  columnId: 'in-progress',  title: 'Draft outreach emails for leads',     agentId: 'writer-agent', tags: ['writing'],           progress: 0 },
  { id: 'c6',  columnId: 'in-progress',  title: 'Validate API integrations',           agentId: 'dev-agent',    tags: ['api', 'blocked'],    progress: 0 },
  { id: 'c7',  columnId: 'review',       title: 'User persona research synthesis',     agentId: 'web-agent',    tags: ['research'],          progress: 0 },
  { id: 'c8',  columnId: 'review',       title: 'Refactor data pipeline scripts',      agentId: 'dev-agent',    tags: ['refactor'],          progress: 0 },
  { id: 'c9',  columnId: 'done',         title: 'Index product documentation',         agentId: null,           tags: ['indexing'],          progress: 100 },
  { id: 'c10', columnId: 'done',         title: 'Set up CI/CD workflow',               agentId: null,           tags: ['infra'],             progress: 100 },

  // Bug Report cards (4) — plain-English descriptions students give to Claude
  { id: 'bug1', columnId: 'bug-reports', title: 'The column headers show the wrong number of cards after moving one', agentId: null, tags: ['bug'], progress: 0 },
  { id: 'bug2', columnId: 'bug-reports', title: 'Agent progress bars get stuck and never finish',                     agentId: null, tags: ['bug'], progress: 0 },
  { id: 'bug3', columnId: 'bug-reports', title: 'When I drag a card to another column it just snaps back',            agentId: null, tags: ['bug'], progress: 0 },
  { id: 'bug4', columnId: 'bug-reports', title: 'All the activity timestamps say "0s ago"',                           agentId: null, tags: ['bug'], progress: 0 },
]
