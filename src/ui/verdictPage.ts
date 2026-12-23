import type { Comparison, Decision, Job, Step } from '../types'
import { verdictLabel } from '../verdict'
import { element, picture } from './dom'
import { icon } from './icons'

const DISCLAIMER =
  'This is general guidance, not professional advice. Rules and conditions vary, so follow local codes and the maker’s instructions.'

function section(title: string, ...content: HTMLElement[]): HTMLElement {
  const box = element('section')
  box.append(element('h2', title), ...content)
  return box
}

function bulletList(items: string[]): HTMLElement {
  const list = element('ul')
  for (const item of items) list.append(element('li', item))
  return list
}

// Tools get a small decorative picture: the name beside it already says what it is.
function toolList(tools: Job['tools']): HTMLElement {
  const list = element('ul', undefined, 'tools')
  for (const tool of tools) {
    const item = element('li')
    if (tool.image) item.append(picture(tool.image, ''))
    item.append(element('span', `${tool.name}: ${tool.cost}${tool.note ? `. ${tool.note}` : ''}`))
    list.append(item)
  }
  return list
}

function stopSections(decision: Decision): HTMLElement[] {
  return decision.stopNotes.map((note) => {
    const box = element('section', undefined, 'stop-note')
    box.append(element('h2', note.question), element('p', note.guidance))
    return box
  })
}

// Encouragement only where the job is doable. Stop and Call a pro stay serious.
const ENCOURAGEMENT: Partial<Record<Decision['verdict'], string>> = {
  'try-it': 'You’ve got this. Take your time.',
  'practice-first': 'Good news: a little practice makes this doable.',
}

function verdictHeading(decision: Decision): HTMLElement[] {
  const heading = element('h1', verdictLabel(decision.verdict), `verdict verdict-${decision.verdict}`)
  const line = ENCOURAGEMENT[decision.verdict]
  if (!line) return [heading]
  heading.prepend(icon('check'))
  return [heading, element('p', line, 'verdict-line')]
}

function consideredSection(job: Job): HTMLElement[] {
  if (job.notApplicable.length === 0) return []
  return [section('What we considered', bulletList(job.notApplicable.map((entry) => `${entry.hazard}: ${entry.reason}`)))]
}

function stepList(steps: Step[]): HTMLElement {
  const list = element('ol', undefined, 'steps')
  for (const step of steps) {
    const item = element('li', step.text)
    if (step.image) item.append(picture(step.image, step.alt ?? ''))
    if (step.caption) item.append(element('p', step.caption, 'caption'))
    list.append(item)
  }
  return list
}

function comparisonBox(comparison: Comparison): HTMLElement {
  const box = element('div', undefined, 'comparison')
  box.append(
    element('h3', comparison.caption),
    element('p', 'Good', 'label good'),
    picture(comparison.good, comparison.goodAlt),
    element('p', 'Not this', 'label bad'),
    picture(comparison.bad, comparison.badAlt),
  )
  return box
}

function nextLink(next: NonNullable<Job['next']>): HTMLElement {
  const link = element('a', next.label, 'back')
  link.href = `#/job/${next.job}`
  return link
}

// How-to sections are for jobs you can try or practice. Not for Stop or Call a pro.
function howToSections(job: Job): HTMLElement[] {
  return [
    ...(job.steps?.length ? [section('Steps', stepList(job.steps))] : []),
    section('Tools you’ll need (rough cost)', toolList(job.tools)),
    section('A practice step', element('p', job.practiceStep)),
    section('Common mistakes', bulletList(job.commonMistakes), ...(job.comparisons ?? []).map(comparisonBox)),
    section('How to tell it’s good enough', element('p', job.goodEnough)),
    ...(job.next ? [nextLink(job.next)] : []),
  ]
}

function bodySections(job: Job, decision: Decision): HTMLElement[] {
  if (decision.verdict === 'stop') return stopSections(decision)
  const canDoIt = decision.verdict === 'try-it' || decision.verdict === 'practice-first'
  return [bulletList(decision.reasons), ...(canDoIt ? howToSections(job) : []), ...consideredSection(job)]
}

// Draws the final screen. Stop shows why it's unsafe; Call a pro shows why a pro;
// Try it and Practice first also show the how-to.
export function renderVerdict(root: HTMLElement, job: Job, decision: Decision): void {
  const start = element('a', 'Start over', 'back')
  start.href = '#/'
  root.replaceChildren(
    element('p', job.title, 'progress'),
    ...verdictHeading(decision),
    ...bodySections(job, decision),
    element('p', DISCLAIMER, 'disclaimer'),
    start,
  )
}
