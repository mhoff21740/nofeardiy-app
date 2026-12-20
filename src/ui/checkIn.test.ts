// @vitest-environment jsdom
import { expect, test, vi } from 'vitest'
import { jobs } from '../jobs'
import type { Answer, SafetyQuestion } from '../types'
import { renderCheckIn } from './checkIn'

const job = jobs.find((j) => j.id === 'drywall-cut-fit')!

function buttonLabels(root: HTMLElement): string[] {
  return Array.from(root.querySelectorAll('button')).map((b) => b.textContent ?? '')
}

function press(root: HTMLElement, label: string): void {
  const button = Array.from(root.querySelectorAll('button')).find((b) => b.textContent === label)
  if (!button) throw new Error(`No "${label}" button. Buttons: ${buttonLabels(root).join(', ')}`)
  button.click()
}

test('answering every question calls onDone once with every answer', () => {
  const root = document.createElement('div')
  const onDone = vi.fn()
  renderCheckIn(root, job, onDone)

  for (const question of job.questions) {
    press(root, question.kind === 'safety' ? 'Not sure' : 'Yes')
  }

  const expected: Record<string, Answer> = Object.fromEntries(
    job.questions.map((q) => [q.id, q.kind === 'safety' ? 'not-sure' : 'yes']),
  )
  expect(onDone).toHaveBeenCalledTimes(1)
  expect(onDone).toHaveBeenCalledWith(expected)
})

test('safety questions offer Yes, No and Not sure; readiness questions offer only Yes and No', () => {
  const root = document.createElement('div')
  renderCheckIn(root, job, vi.fn())
  expect(job.questions[0].kind).toBe('safety')
  expect(buttonLabels(root)).toEqual(expect.arrayContaining(['Yes', 'No', 'Not sure']))

  for (let i = 0; i < job.questions.length - 1; i++) press(root, 'No')
  expect(job.questions[job.questions.length - 1].kind).toBe('readiness')
  expect(buttonLabels(root)).toContain('Yes')
  expect(buttonLabels(root)).toContain('No')
  expect(buttonLabels(root)).not.toContain('Not sure')
})

test('shows one question at a time with its reason and a progress line', () => {
  const root = document.createElement('div')
  renderCheckIn(root, job, vi.fn())
  expect(root.textContent).toContain(`Question 1 of ${job.questions.length}`)
  expect(root.textContent).toContain(job.questions[0].text)
  expect(root.textContent).toContain(job.questions[0].why)
  expect(root.textContent).not.toContain(job.questions[1].text)

  press(root, 'No')
  expect(root.textContent).toContain(`Question 2 of ${job.questions.length}`)
})

test('Back returns to the earlier question and keeps the answer given', () => {
  const root = document.createElement('div')
  renderCheckIn(root, job, vi.fn())
  press(root, 'Not sure')
  press(root, 'Back')

  expect(root.textContent).toContain(`Question 1 of ${job.questions.length}`)
  const chosen = root.querySelector('button[aria-pressed="true"]')
  expect(chosen?.textContent).toBe('Not sure')
})

test('Back on the first question links to the job list', () => {
  const root = document.createElement('div')
  renderCheckIn(root, job, vi.fn())
  const back = root.querySelector('a[href="#/"]')
  expect(back).not.toBeNull()
})

test('a tape-measure ruler shows one tick per question and fills up to the current one', () => {
  const root = document.createElement('div')
  renderCheckIn(root, job, vi.fn())
  press(root, 'No')

  const ruler = root.querySelector('.ruler')
  expect(ruler?.getAttribute('role')).toBe('presentation')
  expect(ruler?.querySelectorAll('.tick')).toHaveLength(job.questions.length)
  expect(ruler?.querySelectorAll('.tick.done')).toHaveLength(2)
  expect(root.textContent).toContain(`Question 2 of ${job.questions.length}`)
})

test('a safety question with a picture shows it with the examples-only line', () => {
  const root = document.createElement('div')
  const [first, ...others] = job.questions
  const rest = others.map((q) => ({ ...q, image: undefined }))
  renderCheckIn(root, { ...job, questions: [{ ...(first as SafetyQuestion), image: 'signs/a.webp', alt: 'A stain.' }, ...rest] }, vi.fn())
  expect(root.querySelector('img.sign')?.getAttribute('src')).toBe(`${import.meta.env.BASE_URL}signs/a.webp`)
  expect(root.querySelector('img.sign')?.getAttribute('alt')).toBe('A stain.')
  expect(root.querySelector('.caption')?.textContent).toBe('These are only examples. If you’re not sure, pick Not sure.')
  press(root, 'No')
  expect(root.querySelector('img.sign')).toBeNull()
  expect(root.querySelector('.caption')).toBeNull()
})
