import type { Job } from '../types'
import { element } from './dom'
import { icon, type IconName } from './icons'

const JOB_ICONS: Record<string, IconName> = {
  'drywall-cut-fit': 'wall',
  'drywall-patch-hole': 'patch',
  'hang-drywall': 'wall',
  'insulate-wall': 'wall',
  'light-switch-replace': 'switch',
  'tape-drywall': 'wall',
}

// Draws the first screen: one big link per job.
export function renderJobList(root: HTMLElement, jobs: Job[]): void {
  const list = element('ul', undefined, 'job-list')
  for (const job of jobs) {
    const link = element('a')
    link.href = `#/job/${job.id}`
    const text = element('span', undefined, 'job-text')
    text.append(element('strong', job.title), element('span', job.summary))
    const badge = element('span', undefined, 'job-icon')
    badge.append(icon(JOB_ICONS[job.id] ?? 'wrench'))
    link.append(badge, text)
    const item = element('li')
    item.append(link)
    list.append(item)
  }
  root.replaceChildren(
    element('h1', 'Should you try it yourself?'),
    element('p', 'Pick a job. A few quick questions will tell you whether to try it, practice first, call a pro, or stop.'),
    list,
  )
}
