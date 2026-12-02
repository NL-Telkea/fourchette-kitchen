import type { Ticket, TicketStatus } from '../contract.ts'

export const COLUMNS: { status: TicketStatus; title: string }[] = [
  { status: 'todo', title: 'À faire' },
  { status: 'in-progress', title: 'En cours' },
  { status: 'ready', title: 'Prêt' },
]

// Répartit les bons par colonne, sans changer l'ordre donné par l'API (le plus ancien d'abord).
export function columns(tickets: Ticket[]): Record<TicketStatus, Ticket[]> {
  const board: Record<TicketStatus, Ticket[]> = { todo: [], 'in-progress': [], ready: [] }
  for (const ticket of tickets) board[ticket.status].push(ticket)
  return board
}

// Ce que fait la flèche d'un bon, ou null quand le bon est prêt.
export function nextStep(status: TicketStatus): string | null {
  if (status === 'todo') return 'en cours'
  if (status === 'in-progress') return 'prêt'
  return null
}
