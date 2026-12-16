import { decide } from './verdict'
import type { Answer, Job } from './types'
import { parseRoute } from './router'
import { renderCheckIn } from './ui/checkIn'
import { renderJobList } from './ui/jobList'
import { renderVerdict } from './ui/verdictPage'

// Answers live only in memory, so a refresh starts the check-in over.
export type AnswerStore = Map<string, Record<string, Answer>>

const sharedAnswers: AnswerStore = new Map()

// Decides which screen to draw for the current web address.
export function renderApp(root: HTMLElement, hash: string, jobs: Job[], store: AnswerStore = sharedAnswers): void {
  const route = parseRoute(hash)
  const job = route.screen === 'list' ? undefined : jobs.find((j) => j.id === route.jobId)
  if (!job || route.screen === 'list') {
    renderJobList(root, jobs)
    return
  }
  if (route.screen === 'checkin') {
    renderCheckIn(root, job, (answers) => {
      store.set(job.id, answers)
      window.location.hash = `#/job/${job.id}/result`
    })
    return
  }
  const answers = store.get(job.id)
  if (!answers) {
    // Refreshed, or opened a result link directly: there's nothing to show, so start the check-in.
    window.location.replace(`#/job/${job.id}`)
    renderApp(root, `#/job/${job.id}`, jobs, store)
    return
  }
  renderVerdict(root, job, decide(job, answers))
}
