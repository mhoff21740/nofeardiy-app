import { expect, test } from 'vitest'
import type { Job } from './types'
import { forVariant } from './variants'

const job = {
  title: 'Hang',
  variants: [
    { id: 'a', label: 'Wood', commonMistakes: ['A only'] },
    { id: 'b', label: 'Metal' },
  ],
  steps: [{ text: 'first' }, { text: 'a step', only: ['a'] }, { text: 'b step', only: ['b'] }, { text: 'last' }],
  tools: [{ name: 'Saw', cost: '$1' }, { name: 'Snips', cost: '$2', only: ['b'] }],
  commonMistakes: ['Shared'],
} as unknown as Job

test('keeps shared and matching items in order, adds the mistakes and names the choice', () => {
  const before = structuredClone(job)
  const wood = forVariant(job, 'a')!
  expect(wood.steps?.map((s) => s.text)).toEqual(['first', 'a step', 'last'])
  expect(wood.tools.map((t) => t.name)).toEqual(['Saw'])
  expect(wood.commonMistakes).toEqual(['Shared', 'A only'])
  expect(wood.title).toBe('Hang: Wood')
  expect(wood.variants).toBeUndefined()
  expect(job).toEqual(before)
})

test('an unknown choice gives nothing', () => {
  expect(forVariant(job, 'nope')).toBeUndefined()
})

test('the next job opens the same choice, and a job without one stays without', () => {
  const withNext = { ...job, next: { job: 'later', label: 'Next: Later' } }
  expect(forVariant(withNext, 'a')!.next).toEqual({ job: 'later/a', label: 'Next: Later' })
  expect(withNext.next.job).toBe('later')
  expect(forVariant(job, 'a')!.next).toBeUndefined()
})

test('comparisons are kept only for the walls they are about', () => {
  const pair = { ...job, comparisons: [{ caption: 'all' }, { caption: 'b', only: ['b'] }] } as unknown as Job
  expect(forVariant(pair, 'a')!.comparisons!.map((c) => c.caption)).toEqual(['all'])
  expect(forVariant(pair, 'b')!.comparisons!.map((c) => c.caption)).toEqual(['all', 'b'])
})
