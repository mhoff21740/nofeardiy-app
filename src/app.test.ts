// @vitest-environment jsdom
import { expect, test } from 'vitest'
import { jobs } from './jobs'
import { renderApp } from './app'

function linkCount(root: HTMLElement): number {
  return root.querySelectorAll('a[href^="#/job/"]').length
}

test('the home address shows the job list', () => {
  const root = document.createElement('div')
  renderApp(root, '', jobs)
  expect(linkCount(root)).toBe(jobs.length)
})

test('an address for a job that does not exist shows the job list', () => {
  const root = document.createElement('div')
  renderApp(root, '#/job/does-not-exist', jobs)
  expect(linkCount(root)).toBe(jobs.length)
})

test('a job address shows that job’s first question', () => {
  const root = document.createElement('div')
  renderApp(root, `#/job/${jobs[0].id}`, jobs)
  expect(root.textContent).toContain(`Question 1 of ${jobs[0].questions.length}`)
})

test('a result address with no saved answers goes back to that job’s check-in', () => {
  const root = document.createElement('div')
  const id = jobs[0].id
  window.location.hash = ''
  renderApp(root, `#/job/${id}/result`, jobs, new Map())
  expect(window.location.hash).toBe(`#/job/${id}`)
})

test('a result address with saved answers shows the verdict', () => {
  const root = document.createElement('div')
  const job = jobs.find((j) => j.id === 'drywall-cut-fit')!
  const answers = Object.fromEntries(job.questions.map((q) => [q.id, q.kind === 'safety' ? 'yes' : 'no'] as const))
  renderApp(root, `#/job/${job.id}/result`, jobs, new Map([[job.id, answers]]))
  expect(root.querySelector('h1')?.textContent).toBe('Stop')
})

const withVariants = {
  ...jobs.find((j) => j.id === 'drywall-cut-fit')!,
  id: 'fixture',
  title: 'Fixture',
  variants: [
    { id: 'a', label: 'Wood' },
    { id: 'b', label: 'Metal' },
  ],
}
const calm = Object.fromEntries(withVariants.questions.map((q) => [q.id, 'no' as const]))

function draw(hash: string, store = new Map()): HTMLElement {
  const root = document.createElement('div')
  window.location.hash = ''
  renderApp(root, hash, [withVariants], store)
  return root
}

function choices(root: HTMLElement): (string | null)[] {
  return Array.from(root.querySelectorAll('a[href^="#/job/fixture/"]'), (a) => a.getAttribute('href'))
}

test.each(['#/job/fixture', '#/job/fixture/nope', '#/job/fixture/result', '#/job/fixture/nope/result'])(
  '%s asks which variant',
  (hash) => {
    expect(choices(draw(hash))).toEqual(['#/job/fixture/a', '#/job/fixture/b'])
  },
)

test('choosing a variant starts the check-in', () => {
  expect(draw('#/job/fixture/a').textContent).toContain('Question 1 of')
})

test('a variant result is titled with the choice', () => {
  expect(draw('#/job/fixture/a/result', new Map([['fixture/a', calm]])).textContent).toContain('Fixture: Wood')
})

test('answers for one variant do not open another’s result', () => {
  draw('#/job/fixture/b/result', new Map([['fixture/a', calm]]))
  expect(window.location.hash).toBe('#/job/fixture/b')
})
