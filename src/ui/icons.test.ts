// @vitest-environment jsdom
import { expect, test } from 'vitest'
import { icon } from './icons'

test('icons are decorative svgs with one stroke width', () => {
  for (const name of ['wall', 'patch', 'switch', 'check', 'wrench'] as const) {
    const svg = icon(name)
    expect(svg.tagName.toLowerCase()).toBe('svg')
    expect(svg.getAttribute('aria-hidden')).toBe('true')
    expect(svg.getAttribute('stroke-width')).toBe('1.5')
  }
})
