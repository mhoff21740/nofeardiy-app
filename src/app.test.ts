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
