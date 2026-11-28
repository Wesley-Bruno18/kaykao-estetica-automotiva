import { describe, expect, it } from 'vitest'
import { getBusinessStatus } from './hours'

describe('Horários em America/Sao_Paulo, independentemente do fuso do navegador', () => {
  it.each([
    ['2026-11-17T10:59:00Z', false, 2],
    ['2026-11-17T11:00:00Z', true, 2],
    ['2026-11-20T20:59:00Z', true, 5],
    ['2026-11-20T21:00:00Z', false, 5],
    ['2026-11-21T11:00:00Z', true, 6],
    ['2026-11-21T17:59:00Z', true, 6],
    ['2026-11-21T18:00:00Z', false, 6],
    ['2026-11-22T15:00:00Z', false, 0],
    ['2026-11-23T15:00:00Z', false, 1],
    ['2026-11-21T01:00:00Z', false, 5],
    ['2026-11-17T03:00:00Z', false, 2],
  ])('%s → aberto=%s, dia=%s', (timestamp, isOpen, day) => {
    expect(getBusinessStatus(new Date(timestamp))).toMatchObject({ isOpen, day })
  })
})
