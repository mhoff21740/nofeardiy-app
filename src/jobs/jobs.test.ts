import { describe, expect, test } from 'vitest'
import { decide } from '../verdict'
import { validateJob } from '../validateJob'
import type { Answer, Job } from '../types'

// Loads every job file in this folder, so new jobs are tested automatically.
const modules = import.meta.glob('./*.json', { eager: true, import: 'default' })
const jobFiles = Object.entries(modules) as [string, Job][]

// Lists the picture files without loading them.
const pictures = Object.keys(import.meta.glob('../../public/{steps,signs,compare,tools}/**/*.webp')).map((path) =>
  path.replace('../../public/', ''),
)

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
    test('has steps, and every step has a picture that exists under public/', () => {
      expect(job.steps?.length).toBeGreaterThan(0)
      for (const step of job.steps ?? []) expect(pictures).toContain(step.image)
    })

    test('every tool has a picture that exists under public/', () => {
      for (const tool of job.tools) expect(pictures, tool.name).toContain(tool.image)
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
