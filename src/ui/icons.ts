export type IconName = 'wall' | 'patch' | 'switch' | 'check' | 'wrench'

// Static line-icon paths (24x24, drawn by us). Never built from job text.
const PATHS: Record<IconName, string> = {
  wall: 'M3 5h18v14H3zM3 12h18M9 5v7M15 12v7',
  patch: 'M4 4h16v16H4zM9 9h6v6H9zM9 9l6 6M15 9l-6 6',
  switch: 'M7 3h10v18H7zM12 8v3M10 14h4v3h-4z',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  wrench: 'M14.5 6.5a4 4 0 0 0-5 5L4 17l3 3 5.5-5.5a4 4 0 0 0 5-5l-2.5 2.5-2-.5-.5-2z',
}

export function icon(name: IconName): SVGElement {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
  svg.setAttribute('viewBox', '0 0 24 24')
  svg.setAttribute('fill', 'none')
  svg.setAttribute('stroke', 'currentColor')
  svg.setAttribute('stroke-width', '1.5')
  svg.setAttribute('stroke-linecap', 'round')
  svg.setAttribute('stroke-linejoin', 'round')
  svg.setAttribute('aria-hidden', 'true')
  svg.setAttribute('focusable', 'false')
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path')
  path.setAttribute('d', PATHS[name])
  svg.append(path)
  return svg
}
