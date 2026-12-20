// Makes a page element, optionally with plain text inside it.
// Using textContent (not innerHTML) means job text can never be treated as page code.
export function element<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  text?: string,
  className?: string,
): HTMLElementTagNameMap[K] {
  const el = document.createElement(tag)
  if (text !== undefined) el.textContent = text
  if (className) el.className = className
  return el
}

// A lazy-loaded picture from public/. BASE_URL because the live site sits in a subfolder.
export function picture(path: string, alt: string, className?: string): HTMLImageElement {
  const image = element('img', undefined, className)
  image.src = import.meta.env.BASE_URL + path
  image.alt = alt
  image.width = 1200
  image.height = 900
  image.setAttribute('loading', 'lazy')
  return image
}
