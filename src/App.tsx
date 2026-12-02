import { useState } from 'react'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Board } from './components/Board.tsx'
import type { Ticket } from './contract.ts'
import { call, sentence } from './lib/api.ts'
import { useData } from './lib/useData.ts'
import { useLock } from './lib/useLock.ts'

const REFRESH_MS = 5000

export function App() {
  const { data: tickets, error, reload } = useData<Ticket[]>('/api/kitchen/tickets', REFRESH_MS)
  const { busy, guard } = useLock()
  const [actionError, setActionError] = useState<string | null>(null)

  function advance(ticket: Ticket) {
    return guard(async () => {
      try {
        await call<Ticket>('POST', `/api/kitchen/tickets/${ticket.id}/advance`)
        setActionError(null)
      } catch (e) {
        // Par exemple 409 : un collègue a déjà fait avancer ce bon. On recharge pour voir l'état réel.
        setActionError(sentence(e))
      }
      await reload()
    })
  }

  return (
    <div className="mx-auto flex min-h-screen max-w-[1600px] flex-col gap-5 p-6">
      <header className="border-kitchen-accent flex items-baseline justify-between border-b-4 pb-3">
        <h1 className="text-4xl font-bold tracking-tight">Fourchette & Cie — Cuisine</h1>
        <p className="text-muted-foreground text-sm">Données fictives de formation</p>
      </header>
      {error !== null && (
        <Alert variant="destructive" className="flex items-center justify-between gap-4 text-lg">
          <AlertTitle className="text-xl font-bold">{error}</AlertTitle>
          <Button variant="outline" onClick={() => void reload()}>
            Réessayer
          </Button>
        </Alert>
      )}
      {actionError !== null && (
        <Alert variant="destructive" className="flex items-center justify-between gap-4 text-lg">
          <AlertTitle className="text-xl font-bold">{actionError}</AlertTitle>
          <AlertDescription>
            <Button variant="outline" onClick={() => setActionError(null)}>
              Fermer
            </Button>
          </AlertDescription>
        </Alert>
      )}
      <main className="flex flex-1 flex-col">
        {tickets === null ? (
          error === null && <p className="text-xl">Chargement des bons…</p>
        ) : (
          <Board tickets={tickets} busy={busy} onAdvance={advance} />
        )}
      </main>
      <footer className="text-muted-foreground text-sm">
        Fourchette & Cie — Solutions de restauration à taille humaine
      </footer>
    </div>
  )
}
