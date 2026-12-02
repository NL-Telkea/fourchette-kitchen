import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { Ticket } from '../contract.ts'
import { nextStep } from '../lib/board.ts'
import { quantity } from '../lib/format.ts'

type Props = {
  ticket: Ticket
  busy: boolean
  onAdvance: (ticket: Ticket) => void
}

export function TicketCard({ ticket, busy, onAdvance }: Props) {
  const next = nextStep(ticket.status)

  return (
    <article className="ticket flex flex-col gap-3 rounded-b-lg bg-white px-5 pt-6 pb-4 text-neutral-900 shadow-md">
      <header className="flex items-center justify-between gap-3">
        <h3 className="font-mono text-2xl font-bold">n° {ticket.number}</h3>
        <span className="rounded-full border-2 border-neutral-900 px-3 py-0.5 text-lg font-semibold">
          Table {ticket.table}
        </span>
      </header>
      <ul className="flex flex-col gap-1.5">
        {ticket.lines.map((line) => (
          <li key={line.id} className="text-xl leading-snug">
            <span className="font-semibold">{quantity(line.quantity, line.dish)}</span>
            {line.note !== null && (
              <p className="bg-kitchen-accent text-kitchen-accent-foreground mt-1 w-fit rounded px-2 text-lg font-bold">
                {line.note}
              </p>
            )}
          </li>
        ))}
      </ul>
      {next !== null && (
        <Button
          className="bg-kitchen-accent text-kitchen-accent-foreground hover:bg-kitchen-accent/85 h-12 w-16 self-end border-2 border-neutral-900"
          aria-label={`Bon n° ${ticket.number} : passer ${next}`}
          title={`Passer ${next}`}
          disabled={busy}
          onClick={() => onAdvance(ticket)}
        >
          <ArrowRight className="size-7" strokeWidth={3} />
        </Button>
      )}
    </article>
  )
}
