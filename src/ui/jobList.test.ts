// @vitest-environment jsdom
import { expect, test } from 'vitest'
import { jobs } from '../jobs'
import { renderJobList } from './jobList'

test('shows one link per job with its title and summary', () => {
  const root = document.createElement('div')
  renderJobList(root, jobs)

  const links = Array.from(root.querySelectorAll('a'))
  expect(links).toHaveLength(jobs.length)
  for (const job of jobs) {
    const link = links.find((a) => a.getAttribute('href') === `#/job/${job.id}`)
    expect(link, job.id).toBeDefined()
    expect(link?.textContent).toContain(job.title)
    expect(link?.textContent).toContain(job.summary)
  }
})

test('lists the jobs in alphabetical order by title', () => {
  const titles = jobs.map((j) => j.title)
  expect(titles).toEqual([...titles].sort((a, b) => a.localeCompare(b)))
})

test('each job card has one decorative icon that adds no text', () => {
  const root = document.createElement('div')
  renderJobList(root, jobs)
  for (const link of Array.from(root.querySelectorAll('a'))) {
    expect(link.querySelectorAll('svg')).toHaveLength(1)
    expect(link.querySelector('svg')?.textContent).toBe('')
  }
})
