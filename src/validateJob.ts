import { HAZARDS } from './types'

type Obj = Record<string, unknown>

const MIN_QUESTIONS = 3
const MAX_QUESTIONS = 5
const MAX_QUESTIONS_WITH_VARIANTS = 7
const REQUIRED_TEXT_FIELDS = ['id', 'title', 'summary', 'defaultReason', 'practiceStep', 'goodEnough']
const DEFAULT_VERDICTS = ['try-it', 'practice-first', 'call-a-pro']
const VARIANT_KEYS = ['id', 'label', 'commonMistakes']
const ITEM_KEYS = {
  steps: ['text', 'image', 'alt', 'caption', 'only'],
  tools: ['name', 'cost', 'note', 'image', 'only'],
  comparisons: ['caption', 'good', 'goodAlt', 'bad', 'badAlt', 'only'],
}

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

function checkNext(job: Obj, name: string): string[] {
  const next = job.next
  if (next === undefined || (isObject(next) && hasText(next.job) && hasText(next.label))) return []
  return [`${name}: 'next' needs a 'job' and a 'label'.`]
}

// Catches typos that would otherwise silently show a step or tool to the wrong readers.
function checkItems(job: Obj, field: keyof typeof ITEM_KEYS, ids: Set<unknown>, name: string): string[] {
  const problems: string[] = []
  const items = asList(job[field]).filter(isObject)
  for (const item of items) {
    for (const key of Object.keys(item)) {
      if (!ITEM_KEYS[field].includes(key)) problems.push(`${name}: unknown field '${key}' in ${field}.`)
    }
    if (!('only' in item)) continue
    if (!Array.isArray(item.only) || item.only.length === 0) {
      problems.push(`${name}: 'only' must be a list of variant ids (in ${field}).`)
    }
    for (const id of asList(item.only)) {
      if (!ids.has(id)) problems.push(`${name}: one of the ${field} is for an unknown variant '${id}'.`)
    }
  }
  // A variant needs steps and tools, but may have no comparisons.
  if (field === 'comparisons') return problems
  for (const id of ids) {
    if (!items.some((item) => item.only === undefined || asList(item.only).includes(id))) {
      problems.push(`${name}: variant '${id}' has no ${field}.`)
    }
  }
  return problems
}

function checkVariant(variant: unknown, i: number, name: string): string[] {
  const entry = isObject(variant) ? variant : {}
  const problems = ['id', 'label']
    .filter((field) => !hasText(entry[field]))
    .map((field) => `${name}: variant ${i + 1} needs '${field}'.`)
  // The id becomes part of the web address, so keep it plain.
  if (hasText(entry.id) && !/^[a-z0-9-]+$/.test(entry.id as string)) {
    problems.push(`${name}: variant ids use only lowercase letters, numbers and dashes, not '${entry.id}'.`)
  }
  for (const key of Object.keys(entry)) {
    if (!VARIANT_KEYS.includes(key)) problems.push(`${name}: unknown field '${key}' in variants.`)
  }
  if (entry.id === 'result') problems.push(`${name}: a variant can't use the id 'result'.`)
  if (entry.commonMistakes !== undefined && !Array.isArray(entry.commonMistakes)) {
    problems.push(`${name}: variant ${i + 1} 'commonMistakes' must be a list.`)
  }
  return problems
}

function checkVariants(job: Obj, name: string): string[] {
  const variants = asList(job.variants)
  const problems: string[] = []
  if (job.variants !== undefined && variants.length === 0) {
    problems.push(`${name}: 'variants' must be a list with at least one entry.`)
  }
  const ids = new Set<unknown>()
  variants.forEach((variant, i) => {
    problems.push(...checkVariant(variant, i, name))
    if (!isObject(variant)) return
    if (ids.has(variant.id)) problems.push(`${name}: two variants share the id '${variant.id}'.`)
    ids.add(variant.id)
  })
  const fields = ['steps', 'tools', 'comparisons'] as const
  return [...problems, ...fields.flatMap((field) => checkItems(job, field, ids, name))]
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
    ...checkNext(job, name),
  ]
}
