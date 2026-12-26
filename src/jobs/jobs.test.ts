import { describe, expect, test } from 'vitest'
import { decide } from '../verdict'
import { validateJob } from '../validateJob'
import type { Answer, Job } from '../types'
import { forVariant } from '../variants'

// Loads every job file in this folder, so new jobs are tested automatically.
const modules = import.meta.glob('./*.json', { eager: true, import: 'default' })
const jobFiles = Object.entries(modules) as [string, Job][]

// Lists the picture files without loading them.
const pictures = Object.keys(import.meta.glob('../../public/{steps,signs,compare,tools}/**/*.webp')).map((path) =>
  path.replace('../../public/', ''),
)

// Words come first for a new guide. Remove a job from here once its pictures are in.
const NOT_PICTURED = ['tape-drywall']

// Answers where every safety question is "no" and every readiness question is "no".
function calmAnswers(job: Job): Record<string, Answer> {
  return Object.fromEntries(job.questions.map((q) => [q.id, 'no' as Answer]))
}

describe('job files', () => {
  test('there is at least one job file', () => {
    expect(jobFiles.length).toBeGreaterThan(0)
  })

  test('includes the patch-a-small-hole job', () => {
    expect(jobFiles.map(([, job]) => job.id)).toContain('drywall-patch-hole')
  })

  describe('light-switch-replace', () => {
    const job = jobFiles.map(([, j]) => j).find((j) => j.id === 'light-switch-replace')

    test('exists', () => {
      expect(job).toBeDefined()
    })

    test('never reaches try-it when the power can not be confirmed off', () => {
      if (!job) throw new Error('light-switch-replace job is missing')
      const experienced = { ...calmAnswers(job), 'switched-before': 'yes' as Answer }
      expect(decide(job, experienced).verdict).toBe('try-it')
      for (const answer of ['yes', 'not-sure'] as const) {
        expect(decide(job, { ...experienced, 'power-not-confirmed': answer }).verdict).toBe('stop')
      }
    })

    test('a first-timer who passes every safety check is told to call a pro', () => {
      if (!job) throw new Error('light-switch-replace job is missing')
      const firstTimer = { ...calmAnswers(job), 'switched-before': 'no' as Answer }
      expect(decide(job, firstTimer).verdict).toBe('call-a-pro')
    })
  })

  describe.each(jobFiles)('%s', (_file, job) => {
    const isNeeded = (item: { image?: string }) => item.image !== undefined || !NOT_PICTURED.includes(job.id)

    test('has steps, and every step has a picture that exists under public/', () => {
      expect(job.steps?.length).toBeGreaterThan(0)
      for (const step of (job.steps ?? []).filter(isNeeded)) expect(pictures).toContain(step.image)
    })

    test('every tool has a picture that exists under public/', () => {
      for (const tool of job.tools.filter(isNeeded)) expect(pictures, tool.name).toContain(tool.image)
    })

    test('its next job exists and has the same versions', () => {
      if (!job.next) return
      const next = jobFiles.map(([, j]) => j).find((j) => j.id === job.next!.job)
      expect(next, job.next.job).toBeDefined()
      // A next job with no versions suits every version of this one.
      if (!next!.variants) return
      expect((next!.variants ?? []).map((v) => v.id)).toEqual(expect.arrayContaining((job.variants ?? []).map((v) => v.id)))
      expect(Boolean(job.variants)).toBe(true)
    })

    test('passes validation with no problems', () => {
      expect(validateJob(job)).toEqual([])
    })

    test('every safety question picture exists under public/', () => {
      for (const q of job.questions) {
        if (q.kind === 'safety' && q.image) expect(pictures).toContain(q.image)
      }
    })

    test('every comparison picture exists under public/', () => {
      for (const c of job.comparisons ?? []) {
        expect(pictures).toContain(c.good)
        expect(pictures).toContain(c.bad)
      }
    })

    test('every safety question gives Stop for yes and for not-sure', () => {
      const safety = job.questions.filter((q) => q.kind === 'safety')
      expect(safety.length).toBeGreaterThan(0)
      for (const question of safety) {
        for (const answer of ['yes', 'not-sure'] as const) {
          const result = decide(job, { ...calmAnswers(job), [question.id]: answer })
          expect(result.verdict, `${job.id}: '${question.id}' answered ${answer}`).toBe('stop')
        }
      }
    })
  })
})

describe('hang-drywall', () => {
  const job = jobFiles.map(([, j]) => j).find((j) => j.id === 'hang-drywall')!

  test.each(['wood', 'furring', 'metal'])('the %s version is a complete job with its own screw step', (id) => {
    const version = forVariant(job, id)!
    expect(version.tools.length).toBeGreaterThan(0)
    expect(version.steps!.filter((s) => s.text.startsWith("Screw to "))).toHaveLength(1)
  })

  test('a first-timer who passes every safety check practices first, so sees the guide', () => {
    expect(decide(job, calmAnswers(job)).verdict).toBe('practice-first')
  })
})

// Figures taken from the 2021 IRC (Maryland's base code); see the job's sources.
test.each(['wood', 'furring', 'metal'])('hang drywall (%s) states the code figures', (id) => {
  const text = forVariant(jobFiles.find(([, j]) => j.id === 'hang-drywall')![1], id)!.steps!.map((s) => s.text).join(' ')
  const screws = forVariant(jobFiles.find(([, j]) => j.id === 'hang-drywall')![1], id)!.steps!.find((s) => s.text.startsWith('Screw to '))!.text
  expect(screws).toContain('every gap is 16 inches or less, screws can be up to 16 inches apart')
  expect(screws).toContain('any gap is more than 16 inches, no more than 12 inches')
  expect(text).toContain('1/4-inch gap')
  expect(text).not.toContain('thin scraps')
})

describe('insulate-wall', () => {
  const job = jobFiles.map(([, j]) => j).find((j) => j.id === 'insulate-wall')!
  const stepText = (id: string) => forVariant(job, id)!.steps!.map((s) => s.text).join(' ')

  test.each(['wood', 'furring', 'metal'])('the %s version leads to the same hang-drywall version', (id) => {
    const version = forVariant(job, id)!
    expect(version.steps!.length).toBeGreaterThan(0)
    expect(version.tools.length).toBeGreaterThan(0)
    expect(version.next!.job).toBe(`hang-drywall/${id}`)
    for (const tool of version.tools) expect(tool.cost, tool.name).toMatch(/\$\d/)
  })

  test('a first-timer practices first, and someone experienced can try it', () => {
    expect(decide(job, calmAnswers(job)).verdict).toBe('practice-first')
    expect(decide(job, { ...calmAnswers(job), 'insulated-before': 'yes' }).verdict).toBe('try-it')
  })

  // Figures and warnings come from the makers and code pages in the job's sources.
  test.each(['wood', 'metal'])('%s says how to size batts and which way the paper faces', (id) => {
    expect(stepText(id)).toContain('1/2 inch bigger')
    expect(stepText(id)).toContain('toward the room')
    expect(stepText(id)).toMatch(/never add plastic/i)
  })

  test.each(['wood', 'furring', 'metal'])('%s keeps its safety warnings, in a safe order', (id) => {
    const text = stepText(id)
    for (const phrase of ['brick, block or metal', 'licensed gas fitter', 'IC rated', "don't trust it", 'shower or tub walls']) {
      expect(text).toContain(phrase)
    }
    // Wiring and pipes are inspected before insulation hides them.
    expect(text.indexOf('before insulation goes in')).toBeGreaterThan(-1)
    expect(text.indexOf('before insulation goes in')).toBeLessThan(text.indexOf('Measure every'))
  })

  test('old knob-and-tube wiring stops the job', () => {
    const wiring = job.questions.find((q) => q.id === 'wiring')!
    expect(wiring.text).toContain('china knobs')
    expect(wiring.kind === 'safety' && wiring.stopGuidance).toContain('knob-and-tube')
  })

  test('only metal asks for full-width batts', () => {
    expect(stepText('metal')).toContain('16 or 24 inches wide')
    expect(stepText('wood')).not.toContain('16 or 24 inches wide')
  })

  test('furring covers its foam, stops for the wrong strips and never mentions batts', () => {
    const text = stepText('furring')
    for (const phrase of ['at least 1/2 inch thick', '6 to 12 inches apart', 'side to side', 'no added vapor retarder']) {
      expect(text).toContain(phrase)
    }
    expect(text).not.toMatch(/\bbatts?\b/i)
  })
})
