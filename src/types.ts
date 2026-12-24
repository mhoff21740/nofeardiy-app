// The six kinds of danger every job must account for.
export const HAZARDS = [
  'electrical',
  'plumbing',
  'gas',
  'structural',
  'asbestos-lead',
  'moisture-mold',
] as const
export type Hazard = (typeof HAZARDS)[number]

export type Verdict = 'try-it' | 'practice-first' | 'call-a-pro' | 'stop'
export type Answer = 'yes' | 'no' | 'not-sure'

// "Yes" (or "not sure") to a safety question always means Stop.
export interface SafetyQuestion {
  id: string
  kind: 'safety'
  text: string
  why: string
  hazard: Hazard
  stopGuidance: string
  image?: string // what to look for; path under public/
  alt?: string
}

// Readiness questions are yes/no and nudge the verdict, but never stop it.
export interface ReadinessQuestion {
  id: string
  kind: 'readiness'
  text: string
  why: string
}

export type Question = SafetyQuestion | ReadinessQuestion

export interface Rule {
  questionId: string
  answer: 'yes' | 'no'
  verdict: Exclude<Verdict, 'stop'>
  reason: string
}

export interface NotApplicable {
  hazard: Hazard
  reason: string
}

export interface Tool {
  name: string
  cost: string // rough US dollars, like "$12–$20"
  note?: string
  only?: string[] // variant ids; leave out to show for all
  image?: string // small picture of the tool; path under public/. Decorative, the name is beside it.
}

// One numbered how-to step. A picture is optional, but never without a description.
export interface Step {
  text: string
  image?: string // path under public/, like "steps/drywall-patch-hole/1.webp"
  alt?: string
  only?: string[] // variant ids; leave out to show for all
  caption?: string // only for a detail the picture alone makes easy to miss
}

// A right way next to a wrong way.
export interface Comparison {
  caption: string
  good: string // path under public/
  goodAlt: string
  bad: string
  badAlt: string
  only?: string[] // variant ids; leave out to show for all
}

// One version of a job, such as what the drywall is fastened to.
export interface Variant {
  id: string
  label: string
  commonMistakes?: string[] // added to the shared ones
}

export interface Job {
  id: string
  title: string
  summary: string
  sources: string[]
  questions: Question[]
  notApplicable: NotApplicable[]
  rules: Rule[]
  defaultVerdict: Exclude<Verdict, 'stop'>
  defaultReason: string
  tools: Tool[]
  practiceStep: string
  commonMistakes: string[]
  goodEnough: string
  steps?: Step[]
  comparisons?: Comparison[]
  variants?: Variant[]
  next?: { job: string; label: string } // the job that follows this one: its id, and the link text
}

export interface StopNote {
  question: string
  guidance: string
}

export interface Decision {
  verdict: Verdict
  reasons: string[]
  stopNotes: StopNote[]
}
