import { decide } from './verdict'
import type { Answer, Job } from './types'
import { parseRoute } from './router'
import { forVariant } from './variants'
import { renderCheckIn } from './ui/checkIn'
import { renderJobList } from './ui/jobList'
import { renderVariantPicker } from './ui/variantPicker'
import { renderVerdict } from './ui/verdictPage'

// Answers live only in memory, so a refresh starts the check-in over.
export type AnswerStore = Map<string, Record<string, Answer>>

const sharedAnswers: AnswerStore = new Map()

// Decides which screen to draw for the current web address.
export function renderApp(root: HTMLElement, hash: string, jobs: Job[], store: AnswerStore = sharedAnswers): void {
  const route = parseRoute(hash)
  const found = route.screen === 'list' ? undefined : jobs.find((j) => j.id === route.jobId)
  if (!found || route.screen === 'list' || (route.variantId && !found.variants)) {
    renderJobList(root, jobs)
    return
  }
  const job = found.variants ? forVariant(found, route.variantId ?? '') : found
  if (!job) {
    renderVariantPicker(root, found)
    return
  }
  // The job's address, and the key its answers are saved under.
  const key = found.variants ? `${job.id}/${route.variantId}` : job.id
  if (route.screen === 'checkin') {
    renderCheckIn(root, job, (answers) => {
      store.set(key, answers)
      window.location.hash = `#/job/${key}/result`
    })
    return
  }
  const answers = store.get(key)
  if (!answers) {
    // Refreshed, or opened a result link directly: there's nothing to show, so start the check-in.
    window.location.replace(`#/job/${key}`)
    renderApp(root, `#/job/${key}`, jobs, store)
    return
  }
  // forVariant adds this version to the next link; a next job without versions takes its plain address.
  const isPlainNext = found.next && !jobs.find((j) => j.id === found.next!.job)?.variants
  renderVerdict(root, isPlainNext ? { ...job, next: found.next } : job, decide(job, answers))
}
