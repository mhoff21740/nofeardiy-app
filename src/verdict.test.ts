import { describe, expect, test } from 'vitest'
import { decide, verdictLabel } from './verdict'
import type { Job } from './types'

// A small made-up job, just for testing the rules.
const sampleJob: Job = {
  id: 'sample',
  title: 'Sample job',
  summary: 'Used only by tests',
  sources: ['test'],
  questions: [
    {
      id: 'wires',
      kind: 'safety',
      text: 'Could there be live wires here?',
      why: 'Cutting into live wires can shock you.',
      hazard: 'electrical',
      stopGuidance: 'Find the breaker and test the wires first.',
    },
    {
      id: 'pipes',
      kind: 'safety',
      text: 'Could there be pipes here?',
      why: 'Cutting a pipe floods the wall.',
      hazard: 'plumbing',
      stopGuidance: 'Shut off the water and look behind the board.',
    },
    {
      id: 'before',
      kind: 'readiness',
      text: 'Have you done this before?',
      why: 'Experience lowers the chance of a mistake.',
    },
    {
      id: 'tools',
      kind: 'readiness',
      text: 'Do you own the tools?',
      why: 'Borrowed tools are easy to misuse.',
    },
  ],
  notApplicable: [],
  rules: [
    { questionId: 'before', answer: 'yes', verdict: 'try-it', reason: 'You have done it before.' },
    { questionId: 'before', answer: 'no', verdict: 'call-a-pro', reason: 'First time, high stakes.' },
    { questionId: 'tools', answer: 'no', verdict: 'practice-first', reason: 'Practice with borrowed tools.' },
  ],
  defaultVerdict: 'practice-first',
  defaultReason: 'Nothing special came up, so practice first.',
  tools: [],
  practiceStep: 'Practice on scrap.',
  commonMistakes: [],
  goodEnough: 'It fits.',
}

// Answers where nothing is dangerous and the person is a beginner with tools.
const calmAnswers = { wires: 'no', pipes: 'no', before: 'no', tools: 'yes' } as const

describe('decide: safety stops', () => {
  test('stops when a safety question is answered yes', () => {
    const result = decide(sampleJob, { ...calmAnswers, wires: 'yes' })
    expect(result.verdict).toBe('stop')
    expect(result.stopNotes).toEqual([
      { question: 'Could there be live wires here?', guidance: 'Find the breaker and test the wires first.' },
    ])
  })

  test('stops when a safety question is answered not-sure', () => {
    const result = decide(sampleJob, { ...calmAnswers, pipes: 'not-sure' })
    expect(result.verdict).toBe('stop')
  })

  test('stop beats every readiness rule', () => {
    const result = decide(sampleJob, { ...calmAnswers, wires: 'yes', before: 'yes' })
    expect(result.verdict).toBe('stop')
  })

  test('a missing safety answer counts as not-sure and stops', () => {
    const { pipes: _skipped, ...withoutPipes } = calmAnswers
    const result = decide(sampleJob, withoutPipes)
    expect(result.verdict).toBe('stop')
    expect(result.stopNotes.map((n) => n.question)).toEqual(['Could there be pipes here?'])
  })

  test('lists every safety question that triggered the stop', () => {
    const result = decide(sampleJob, { ...calmAnswers, wires: 'yes', pipes: 'not-sure' })
    expect(result.stopNotes).toHaveLength(2)
  })
})

describe('decide: readiness rules', () => {
  test('uses the most cautious triggered rule and only its reasons', () => {
    // before=yes triggers try-it, tools=no triggers practice-first,
    // so the more cautious practice-first wins.
    const result = decide(sampleJob, { ...calmAnswers, before: 'yes', tools: 'no' })
    expect(result.verdict).toBe('practice-first')
    expect(result.reasons).toEqual(['Practice with borrowed tools.'])
    expect(result.stopNotes).toEqual([])
  })

  test('call-a-pro beats practice-first and try-it', () => {
    const result = decide(sampleJob, { ...calmAnswers, before: 'no', tools: 'no' })
    expect(result.verdict).toBe('call-a-pro')
    expect(result.reasons).toEqual(['First time, high stakes.'])
  })

  test('falls back to the default verdict and reason when no rule fires', () => {
    const noRules: Job = { ...sampleJob, rules: [] }
    const result = decide(noRules, calmAnswers)
    expect(result.verdict).toBe('practice-first')
    expect(result.reasons).toEqual(['Nothing special came up, so practice first.'])
  })
})

describe('decide: bad answers fail loudly', () => {
  test('throws naming the question when a readiness answer is missing', () => {
    const { before: _skipped, ...withoutBefore } = calmAnswers
    expect(() => decide(sampleJob, withoutBefore)).toThrow(/before/)
  })

  test('throws when a readiness answer is not-sure', () => {
    expect(() => decide(sampleJob, { ...calmAnswers, tools: 'not-sure' })).toThrow(/tools/)
  })
})

describe('verdictLabel', () => {
  test('returns the exact four names', () => {
    expect(verdictLabel('try-it')).toBe('Try it')
    expect(verdictLabel('practice-first')).toBe('Practice first')
    expect(verdictLabel('call-a-pro')).toBe('Call a pro')
    expect(verdictLabel('stop')).toBe('Stop')
  })
})
