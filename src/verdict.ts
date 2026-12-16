import type { Answer, Decision, Job, Rule, StopNote, Verdict } from './types'

// Least cautious first. A higher number always wins over a lower one.
const CAUTION: Record<Verdict, number> = {
  'try-it': 0,
  'practice-first': 1,
  'call-a-pro': 2,
  stop: 3,
}

const LABELS: Record<Verdict, string> = {
  'try-it': 'Try it',
  'practice-first': 'Practice first',
  'call-a-pro': 'Call a pro',
  stop: 'Stop',
}

export function verdictLabel(verdict: Verdict): string {
  return LABELS[verdict]
}

export function decide(job: Job, answers: Partial<Record<string, Answer>>): Decision {
  // Step 1: safety first. Yes, not-sure, or no answer at all means Stop.
  const stopNotes: StopNote[] = []
  for (const question of job.questions) {
    if (question.kind !== 'safety') continue
    const answer = answers[question.id] ?? 'not-sure'
    if (answer !== 'no') {
      stopNotes.push({ question: question.text, guidance: question.stopGuidance })
    }
  }
  if (stopNotes.length > 0) {
    return { verdict: 'stop', reasons: [], stopNotes }
  }

  // Step 2: readiness rules. Every readiness question needs a clear yes or no.
  for (const question of job.questions) {
    if (question.kind !== 'readiness') continue
    const answer = answers[question.id]
    if (answer !== 'yes' && answer !== 'no') {
      throw new Error(`Missing a yes/no answer for the readiness question "${question.id}"`)
    }
  }
  const triggered: Rule[] = job.rules.filter((rule) => answers[rule.questionId] === rule.answer)

  // Step 3: nothing triggered, so use the job's default.
  if (triggered.length === 0) {
    return { verdict: job.defaultVerdict, reasons: [job.defaultReason], stopNotes: [] }
  }

  // The most cautious triggered rule wins.
  const worst = Math.max(...triggered.map((rule) => CAUTION[rule.verdict]))
  const winners = triggered.filter((rule) => CAUTION[rule.verdict] === worst)
  return {
    verdict: winners[0].verdict,
    reasons: winners.map((rule) => rule.reason),
    stopNotes: [],
  }
}
