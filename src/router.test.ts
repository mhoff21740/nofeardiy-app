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
