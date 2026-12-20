import type { Answer, Job } from '../types'
import { element, picture } from './dom'

const LABELS: Record<Answer, string> = { yes: 'Yes', no: 'No', 'not-sure': 'Not sure' }
const SAFETY_CHOICES: Answer[] = ['yes', 'no', 'not-sure']
const READINESS_CHOICES: Answer[] = ['yes', 'no']

// A tape-measure strip: one tick per question, filled up to the current one.
function ruler(current: number, total: number): HTMLElement {
  const strip = element('div', undefined, 'ruler')
  strip.setAttribute('role', 'presentation')
  for (let i = 0; i < total; i++) strip.append(element('span', undefined, i <= current ? 'tick done' : 'tick'))
  return strip
}

// Asks the job's questions one at a time. Calls onDone once, after the last answer.
export function renderCheckIn(
  root: HTMLElement,
  job: Job,
  onDone: (answers: Record<string, Answer>) => void,
): void {
  const answers: Record<string, Answer> = {}
  let index = 0

  function choose(answer: Answer): void {
    answers[job.questions[index].id] = answer
    if (index === job.questions.length - 1) {
      onDone({ ...answers })
      return
    }
    index += 1
    show()
  }

  function backControl(): HTMLElement {
    if (index === 0) {
      const link = element('a', 'Back to jobs', 'back')
      link.href = '#/'
      return link
    }
    const button = element('button', 'Back', 'back')
    button.type = 'button'
    button.addEventListener('click', () => {
      index -= 1
      show()
    })
    return button
  }

  function show(): void {
    const question = job.questions[index]
    const choices = question.kind === 'safety' ? SAFETY_CHOICES : READINESS_CHOICES
    const buttons = element('div', undefined, 'choices')
    for (const choice of choices) {
      const button = element('button', LABELS[choice], 'choice')
      button.type = 'button'
      button.setAttribute('aria-pressed', String(answers[question.id] === choice))
      button.addEventListener('click', () => choose(choice))
      buttons.append(button)
    }
    root.replaceChildren(
      ruler(index, job.questions.length),
      element('p', `Question ${index + 1} of ${job.questions.length}`, 'progress'),
      element('h1', question.text),
      element('p', question.why, 'why'),
      ...(question.kind === 'safety' && question.image
        ? [
            picture(question.image, question.alt ?? '', 'sign'),
            element('p', 'These are only examples. If you’re not sure, pick Not sure.', 'caption'),
          ]
        : []),
      buttons,
      backControl(),
    )
  }

  show()
}
