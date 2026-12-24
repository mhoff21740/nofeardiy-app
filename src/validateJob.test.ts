import { describe, expect, test } from 'vitest'
import { validateJob } from './validateJob'

// A small job that passes every check. Each test below breaks one thing.
function validJob(): Record<string, any> {
  return {
    id: 'sample',
    title: 'Sample job',
    summary: 'Used only by tests',
    sources: ['Manufacturer instructions'],
    questions: [
      {
        id: 'wires',
        kind: 'safety',
        text: 'Could there be live wires here?',
        why: 'Live wires can shock you.',
        hazard: 'electrical',
        stopGuidance: 'Find the breaker and test the wires first.',
      },
      {
        id: 'pipes',
        kind: 'safety',
        text: 'Could there be pipes here?',
        why: 'Cutting a pipe floods the wall.',
        hazard: 'plumbing',
        stopGuidance: 'Shut off the water first.',
      },
      { id: 'before', kind: 'readiness', text: 'Done this before?', why: 'Experience helps.' },
    ],
    notApplicable: [
      { hazard: 'gas', reason: 'This job never touches gas lines.' },
      { hazard: 'structural', reason: 'Nothing load-bearing is changed.' },
      { hazard: 'asbestos-lead', reason: 'No old material is cut or sanded.' },
      { hazard: 'moisture-mold', reason: 'The area is dry and new.' },
    ],
    rules: [{ questionId: 'before', answer: 'no', verdict: 'practice-first', reason: 'Practice first.' }],
    defaultVerdict: 'try-it',
    defaultReason: 'Looks straightforward.',
    tools: [{ name: 'Knife', cost: '$10' }],
    practiceStep: 'Practice on scrap.',
    commonMistakes: ['Rushing'],
    goodEnough: 'It fits.',
  }
}

function problemsFor(change: (job: Record<string, any>) => void): string {
  const job = validJob()
  change(job)
  return validateJob(job).join('\n')
}

describe('validateJob', () => {
  test('a valid job has no problems', () => {
    expect(validateJob(validJob())).toEqual([])
  })

  test('names a hazard that nothing covers', () => {
    const text = problemsFor((job) => {
      job.notApplicable = job.notApplicable.filter((n: any) => n.hazard !== 'gas')
    })
    expect(text).toMatch(/sample: the hazard 'gas' isn't covered/)
  })

  test('a notApplicable entry needs a written reason', () => {
    const text = problemsFor((job) => {
      job.notApplicable[0].reason = '  '
    })
    expect(text).toMatch(/needs a reason/)
  })

  test('rejects fewer than 3 questions and says how many there are', () => {
    const text = problemsFor((job) => {
      job.questions = job.questions.slice(0, 2)
    })
    expect(text).toMatch(/needs 3 to 5 questions, but this has 2/)
  })

  test('rejects more than 5 questions', () => {
    const text = problemsFor((job) => {
      job.questions.push(
        { id: 'a', kind: 'readiness', text: 'a?', why: 'a' },
        { id: 'b', kind: 'readiness', text: 'b?', why: 'b' },
        { id: 'c', kind: 'readiness', text: 'c?', why: 'c' },
      )
    })
    expect(text).toMatch(/needs 3 to 5 questions, but this has 6/)
  })

  test('catches two questions sharing an id', () => {
    const text = problemsFor((job) => {
      job.questions[1].id = 'wires'
    })
    expect(text).toMatch(/two questions share the id 'wires'/)
  })

  test('catches a rule that points at a question that does not exist', () => {
    const text = problemsFor((job) => {
      job.rules[0].questionId = 'befor'
    })
    expect(text).toMatch(/a rule points at 'befor', which isn't a question in this job/)
  })

  test('catches a rule that points at a safety question', () => {
    const text = problemsFor((job) => {
      job.rules[0].questionId = 'wires'
    })
    expect(text).toMatch(/'wires', which is a safety question/)
  })

  test('a safety question needs stop guidance', () => {
    const text = problemsFor((job) => {
      job.questions[0].stopGuidance = ''
    })
    expect(text).toMatch(/safety question 'wires' needs stop guidance/)
  })

  test('catches an unknown hazard name', () => {
    const text = problemsFor((job) => {
      job.questions[0].hazard = 'electric'
    })
    expect(text).toMatch(/question 'wires' has an unknown hazard 'electric'/)
  })

  test('needs at least one source', () => {
    const text = problemsFor((job) => {
      job.sources = []
    })
    expect(text).toMatch(/needs at least one source/)
  })

  test('catches a missing required field', () => {
    const text = problemsFor((job) => {
      delete job.defaultReason
    })
    expect(text).toMatch(/the field 'defaultReason' is missing or empty/)
  })

  test('input that is not an object gives one message and does not crash', () => {
    expect(validateJob('nonsense')).toHaveLength(1)
    expect(validateJob(null)).toHaveLength(1)
  })
})

describe('validateJob steps', () => {
  test('steps are optional, and a step with a picture and a description is fine', () => {
    const job = validJob()
    job.steps = [{ text: 'Clean it.' }, { text: 'Patch it.', image: 'steps/a.webp', alt: 'A patch.' }]
    expect(validateJob(job)).toEqual([])
  })

  test('names a step with no words', () => {
    expect(problemsFor((job) => (job.steps = [{ text: ' ' }]))).toContain('step 1 needs text')
  })

  test('names a picture with no description', () => {
    const text = problemsFor((job) => (job.steps = [{ text: 'Clean it.', image: 'steps/a.webp' }]))
    expect(text).toContain("step 1 has a picture but no 'alt'")
  })

  test('names steps that are not a list', () => {
    expect(problemsFor((job) => (job.steps = 'Clean it.'))).toContain("'steps' must be a list")
  })
})

describe('validateJob question pictures', () => {
  test('names a question picture with no description', () => {
    expect(problemsFor((job) => (job.questions[0].image = 'signs/a.webp'))).toContain("question 'wires' has a picture but no 'alt'")
  })
})

describe('validateJob comparisons', () => {
  const full = { caption: 'Gap', good: 'compare/a.webp', goodAlt: 'Small gap.', bad: 'compare/b.webp', badAlt: 'Forced in.' }

  test('a complete comparison is fine', () => {
    const job = validJob()
    job.comparisons = [full]
    expect(validateJob(job)).toEqual([])
  })

  test('names what a comparison is missing', () => {
    expect(problemsFor((job) => (job.comparisons = [{ ...full, badAlt: '' }]))).toContain("comparison 1 needs 'badAlt'")
  })
})

describe('variants', () => {
  const two = () => [{ id: 'a', label: 'A' }, { id: 'b', label: 'B' }]
  const extra = (n: number) =>
    Array.from({ length: n }, (_, i) => ({ id: `x${i}`, kind: 'readiness', text: 'x?', why: 'x' }))
  const withVariants = (change: (job: Record<string, any>) => void) =>
    problemsFor((job) => {
      job.variants = two()
      job.steps = [{ text: 'Shared.' }]
      change(job)
    })

  test('a job with variants and nothing wrong has no problems', () => {
    expect(withVariants(() => {})).toBe('')
  })

  test.each([
    ['a variant without a label', (j: any) => delete j.variants[0].label, /variant 1 needs 'label'/],
    ['two variants sharing an id', (j: any) => (j.variants[1].id = 'a'), /two variants share the id 'a'/],
    ["the id 'result'", (j: any) => (j.variants[0].id = 'result'), /can't use the id 'result'/],
    ['a mistyped only on a step', (j: any) => (j.steps[0].only = ['aa']), /unknown variant 'aa'/],
    ['a mistyped only on a tool', (j: any) => (j.tools[0].only = ['zz']), /unknown variant 'zz'/],
    ['a variant with no steps', (j: any) => (j.steps[0].only = ['a']), /variant 'b' has no steps/],
    ['a variant with no tools', (j: any) => (j.tools[0].only = ['a']), /variant 'b' has no tools/],
  ])('reports %s', (_name, change, message) => {
    expect(withVariants(change)).toMatch(message)
  })

  test('allows 7 questions but not 8', () => {
    expect(withVariants((j) => j.questions.push(...extra(4)))).toBe('')
    expect(withVariants((j) => j.questions.push(...extra(5)))).toMatch(/needs 3 to 7 questions, but this has 8/)
  })
})

describe('variant typos', () => {
  const withVariants = (change: (job: Record<string, any>) => void) =>
    problemsFor((job) => {
      job.variants = [{ id: 'a', label: 'A' }, { id: 'b', label: 'B' }]
      job.steps = [{ text: 'Shared.' }]
      change(job)
    })

  test.each([
    ['only written as text', (j: any) => (j.steps[0].only = 'a'), /'only' must be a list/],
    ['an empty only', (j: any) => (j.tools[0].only = []), /'only' must be a list/],
    ['a null only', (j: any) => (j.steps[0].only = null), /'only' must be a list/],
    ['a misspelled key on a step', (j: any) => (j.steps[0].onyl = ['a']), /unknown field 'onyl'/],
    ['a variant that is not an object', (j: any) => j.variants.push('c'), /variant 3 needs 'id'/],
    ['an id with a slash', (j: any) => (j.variants[0].id = 'a/x'), /lowercase letters, numbers and dashes/],
    ['a misspelled key on a variant', (j: any) => (j.variants[0].commonMistake = []), /unknown field 'commonMistake' in variants/],
    ['mistakes written as text', (j: any) => (j.variants[0].commonMistakes = 'Oops'), /commonMistakes' must be a list/],
  ])('reports %s', (_name, change, message) => {
    expect(withVariants(change)).toMatch(message)
  })

  test('reports only on a job that has no variants', () => {
    const text = problemsFor((job) => {
      job.tools[0].only = ['a']
    })
    expect(text).toMatch(/unknown variant 'a'/)
  })
})

describe('next job', () => {
  test('is fine when complete', () => {
    expect(problemsFor((job) => (job.next = { job: 'later', label: 'Next: Later' }))).toBe('')
  })

  test.each([['later'], [null], [{ label: 'Next: Later' }], [{ job: 'later' }]])('reports %j', (next) => {
    expect(problemsFor((job) => (job.next = next))).toBe("sample: 'next' needs a 'job' and a 'label'.")
  })
})

test('a comparison for an unknown variant is named', () => {
  const job = validJob()
  job.variants = [{ id: 'a', label: 'A' }]
  job.steps = [{ text: 'Shared.' }]
  job.comparisons = [{ caption: 'c', good: 'g', goodAlt: 'g', bad: 'b', badAlt: 'b', only: ['z'] }]
  expect(validateJob(job).join(' ')).toContain("comparisons is for an unknown variant 'z'")
})
