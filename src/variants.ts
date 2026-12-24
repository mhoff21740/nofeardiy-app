import type { Job } from './types'

// Turns a job and the chosen variant into an ordinary job, so the screens need no changes.
export function forVariant(job: Job, variantId: string): Job | undefined {
  const variant = job.variants?.find((v) => v.id === variantId)
  if (!variant) return undefined
  const applies = (item: { only?: string[] }) => !item.only || item.only.includes(variantId)
  return {
    ...job,
    title: `${job.title}: ${variant.label}`,
    steps: job.steps?.filter(applies),
    tools: job.tools.filter(applies),
    comparisons: job.comparisons?.filter(applies),
    commonMistakes: [...job.commonMistakes, ...(variant.commonMistakes ?? [])],
    variants: undefined,
    next: job.next && { ...job.next, job: `${job.next.job}/${variantId}` },
  }
}
