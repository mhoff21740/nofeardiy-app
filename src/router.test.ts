import { describe, expect, test } from 'vitest'
import { parseRoute } from './router'

describe('parseRoute', () => {
  test('an empty address shows the job list', () => {
    expect(parseRoute('')).toEqual({ screen: 'list' })
  })

  test('#/ shows the job list', () => {
    expect(parseRoute('#/')).toEqual({ screen: 'list' })
  })

  test('#/job/<id> shows that job’s check-in', () => {
    expect(parseRoute('#/job/drywall-cut-fit')).toEqual({ screen: 'checkin', jobId: 'drywall-cut-fit' })
  })

  test('#/job/<id>/result shows that job’s result', () => {
    expect(parseRoute('#/job/drywall-cut-fit/result')).toEqual({ screen: 'result', jobId: 'drywall-cut-fit' })
  })

  test('an unknown address falls back to the job list', () => {
    expect(parseRoute('#/nonsense/here')).toEqual({ screen: 'list' })
    expect(parseRoute('#/job/')).toEqual({ screen: 'list' })
  })
})

test('reads the variant from check-in and result addresses', () => {
  expect(parseRoute('#/job/hang/metal')).toEqual({ screen: 'checkin', jobId: 'hang', variantId: 'metal' })
  expect(parseRoute('#/job/hang/metal/result')).toEqual({ screen: 'result', jobId: 'hang', variantId: 'metal' })
  expect(parseRoute('#/job/hang/metal/nonsense')).toEqual({ screen: 'list' })
})

test('a mangled address falls back to the job list', () => {
  expect(parseRoute('#/job/%')).toEqual({ screen: 'list' })
  expect(parseRoute('#/job/hang/%')).toEqual({ screen: 'list' })
})
