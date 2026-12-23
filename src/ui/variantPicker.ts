import type { Job } from '../types'
import { element } from './dom'

// Shown before the check-in for jobs that come in more than one version.
export function renderVariantPicker(root: HTMLElement, job: Job): void {
  const list = element('ul', undefined, 'job-list')
  for (const variant of job.variants ?? []) {
    const link = element('a')
    link.href = `#/job/${job.id}/${variant.id}`
    link.append(element('strong', variant.label))
    const item = element('li')
    item.append(link)
    list.append(item)
  }
  const back = element('a', 'Back to jobs', 'back')
  back.href = '#/'
  root.replaceChildren(
    element('p', job.title, 'progress'),
    element('h1', 'What are you fastening it to?'),
    list,
    back,
  )
}
