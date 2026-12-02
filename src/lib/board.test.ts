import { test } from 'node:test'
import assert from 'node:assert/strict'
import type { Ticket, TicketStatus } from '../contract.ts'
import { COLUMNS, columns, nextStep } from './board.ts'

function ticket(number: number, status: TicketStatus): Ticket {
  return { id: number, number, table: 1, status, lines: [] }
}

test('three columns, in the order of the kitchen', () => {
  assert.deepEqual(
    COLUMNS.map(({ status, title }) => [status, title]),
    [
      ['todo', 'À faire'],
      ['in-progress', 'En cours'],
      ['ready', 'Prêt'],
    ],
  )
})

test('columns sorts tickets by status and keeps the order received', () => {
  const board = columns([ticket(1, 'ready'), ticket(2, 'todo'), ticket(3, 'in-progress'), ticket(4, 'todo')])
  assert.deepEqual(board.todo.map((t) => t.number), [2, 4])
  assert.deepEqual(board['in-progress'].map((t) => t.number), [3])
  assert.deepEqual(board.ready.map((t) => t.number), [1])
})

test('columns of no ticket: three empty columns', () => {
  assert.deepEqual(columns([]), { todo: [], 'in-progress': [], ready: [] })
})

test('nextStep: to do goes in progress, in progress goes ready, ready stops', () => {
  assert.equal(nextStep('todo'), 'en cours')
  assert.equal(nextStep('in-progress'), 'prêt')
  assert.equal(nextStep('ready'), null)
})
