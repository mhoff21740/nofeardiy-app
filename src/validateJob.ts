import { HAZARDS } from './types'

type Obj = Record<string, unknown>

const MIN_QUESTIONS = 3
const MAX_QUESTIONS = 5
const MAX_QUESTIONS_WITH_VARIANTS = 7
const REQUIRED_TEXT_FIELDS = ['id', 'title', 'summary', 'defaultReason', 'practiceStep', 'goodEnough']
const DEFAULT_VERDICTS = ['try-it', 'practice-first', 'call-a-pro']

function isObject(value: unknown): value is Obj {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function hasText(value: unknown): boolean {
  return typeof value === 'string' && value.trim() !== ''
}

function asList(value: unknown): unknown[] {
  return Array.isArray(value) ? value : []
}

function checkRequiredFields(job: Obj, name: string): string[] {
  const problems: string[] = []
  for (const field of REQUIRED_TEXT_FIELDS) {
    if (!hasText(job[field])) problems.push(`${name}: the field '${field}' is missing or empty.`)
  }
  if (!DEFAULT_VERDICTS.includes(job.defaultVerdict as string)) {
    problems.push(`${name}: 'defaultVerdict' must be one of ${DEFAULT_VERDICTS.join(', ')}.`)
  }
  const sources = asList(job.sources)
  if (sources.length === 0 || !sources.every(hasText)) {
    problems.push(`${name}: needs at least one source (a real page or manual the advice comes from).`)
  }
  return problems
}

function checkQuestions(questions: Obj[], max: number, name: string): string[] {
  const problems: string[] = []
  if (questions.length < MIN_QUESTIONS || questions.length > max) {
    problems.push(
      `${name}: a check-in needs ${MIN_QUESTIONS} to ${max} questions, but this has ${questions.length}.`,
    )
  }
  const seen = new Set<unknown>()
  for (const question of questions) {
    if (seen.has(question.id)) problems.push(`${name}: two questions share the id '${question.id}'.`)
    seen.add(question.id)
    if (question.kind !== 'safety') continue
    if (question.image !== undefined && !hasText(question.alt)) {
      problems.push(`${name}: question '${question.id}' has a picture but no 'alt' description of it.`)
    }
    if (!(HAZARDS as readonly string[]).includes(question.hazard as string)) {
      problems.push(`${name}: question '${question.id}' has an unknown hazard '${question.hazard}'.`)
    }
    if (!hasText(question.stopGuidance)) {
      problems.push(`${name}: safety question '${question.id}' needs stop guidance (what to do or find out).`)
    }
  }
  return problems
}

function checkRules(rules: Obj[], questions: Obj[], name: string): string[] {
  const problems: string[] = []
  for (const rule of rules) {
    const target = questions.find((q) => q.id === rule.questionId)
    if (!target) {
      problems.push(`${name}: a rule points at '${rule.questionId}', which isn't a question in this job.`)
    } else if (target.kind === 'safety') {
      problems.push(
        `${name}: a rule points at '${rule.questionId}', which is a safety question. Rules are only for readiness questions.`,
      )
    }
  }
  return problems
}

function checkHazards(questions: Obj[], notApplicable: Obj[], name: string): string[] {
  const problems: string[] = []
  for (const entry of notApplicable) {
    if (!hasText(entry.reason)) {
      problems.push(`${name}: the 'notApplicable' entry for '${entry.hazard}' needs a reason.`)
    }
  }
  const covered = new Set<unknown>([
    ...questions.filter((q) => q.kind === 'safety').map((q) => q.hazard),
    ...notApplicable.filter((n) => hasText(n.reason)).map((n) => n.hazard),
  ])
  for (const hazard of HAZARDS) {
    if (!covered.has(hazard)) {
      problems.push(
        `${name}: the hazard '${hazard}' isn't covered. Add a safety question about it, or add a 'notApplicable' entry with a reason.`,
      )
    }
  }
  return problems
}

function checkSteps(steps: unknown, name: string): string[] {
  if (steps === undefined) return []
  if (!Array.isArray(steps)) return [`${name}: 'steps' must be a list.`]
  return steps.flatMap((step: unknown, i) => {
    if (!isObject(step) || !hasText(step.text)) return [`${name}: step ${i + 1} needs text.`]
    if (step.image !== undefined && !hasText(step.alt)) {
      return [`${name}: step ${i + 1} has a picture but no 'alt' description of it.`]
    }
    return []
  })
}

function checkComparisons(comparisons: unknown, name: string): string[] {
  return asList(comparisons).flatMap((entry: unknown, i) =>
    ['caption', 'good', 'goodAlt', 'bad', 'badAlt']
      .filter((field) => !isObject(entry) || !hasText(entry[field]))
      .map((field) => `${name}: comparison ${i + 1} needs '${field}'.`),
  )
}

function checkVariants(job: Obj, name: string): string[] {
  if (job.variants === undefined) return []
  const variants = asList(job.variants).filter(isObject)
  if (variants.length === 0) return [`${name}: 'variants' must be a list with at least one entry.`]
  const problems: string[] = []
  const ids = new Set<unknown>()
  variants.forEach((variant, i) => {
    for (const field of ['id', 'label']) {
      if (!hasText(variant[field])) problems.push(`${name}: variant ${i + 1} needs '${field}'.`)
    }
    if (ids.has(variant.id)) problems.push(`${name}: two variants share the id '${variant.id}'.`)
    if (variant.id === 'result') problems.push(`${name}: a variant can't use the id 'result'.`)
    ids.add(variant.id)
  })
  for (const field of ['steps', 'tools']) {
    const items = asList(job[field]).filter(isObject)
    for (const item of items) {
      for (const id of asList(item.only)) {
        if (!ids.has(id)) problems.push(`${name}: one of the ${field} is for an unknown variant '${id}'.`)
      }
    }
    for (const id of ids) {
      if (!items.some((item) => item.only === undefined || asList(item.only).includes(id))) {
        problems.push(`${name}: variant '${id}' has no ${field}.`)
      }
    }
  }
  return problems
}

// Returns a list of plain-English problems. An empty list means the job is fine.
export function validateJob(job: unknown): string[] {
  if (!isObject(job)) return ['This job file isn’t a valid job (expected an object with fields).']
  const name = hasText(job.id) ? (job.id as string) : 'This job file'
  const questions = asList(job.questions).filter(isObject)
  const rules = asList(job.rules).filter(isObject)
  const notApplicable = asList(job.notApplicable).filter(isObject)
  return [
    ...checkRequiredFields(job, name),
    ...checkQuestions(questions, job.variants ? MAX_QUESTIONS_WITH_VARIANTS : MAX_QUESTIONS, name),
    ...checkVariants(job, name),
    ...checkRules(rules, questions, name),
    ...checkHazards(questions, notApplicable, name),
    ...checkSteps(job.steps, name),
    ...checkComparisons(job.comparisons, name),
  ]
}
