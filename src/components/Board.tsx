import type { Ticket } from '../contract.ts'
import { COLUMNS, columns } from '../lib/board.ts'
import { TicketCard } from './TicketCard.tsx'

type Props = {
  tickets: Ticket[]
  busy: boolean
  onAdvance: (ticket: Ticket) => void
}

export function Board({ tickets, busy, onAdvance }: Props) {
  const board = columns(tickets)

  return (
    <div className="grid flex-1 gap-5 md:grid-cols-3">
      {COLUMNS.map(({ status, title }) => (
        <section
          key={status}
          aria-label={title}
          className="bg-card flex min-h-96 flex-col gap-5 rounded-xl border-2 border-white/15 p-5"
        >
          <h2 className="border-b-2 border-dashed border-white/30 pb-3 text-center text-3xl font-bold">
            {title} <span className="text-muted-foreground font-mono text-xl">({board[status].length})</span>
          </h2>
          {board[status].map((ticket) => (
            <TicketCard key={ticket.id} ticket={ticket} busy={busy} onAdvance={onAdvance} />
          ))}
        </section>
      ))}
    </div>
  )
}
