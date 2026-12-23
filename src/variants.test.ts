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
