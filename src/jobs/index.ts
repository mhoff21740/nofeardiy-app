import type { Job } from '../types'

// Loads every JSON file in this folder, so adding a job needs no code change.
const modules = import.meta.glob('./*.json', { eager: true, import: 'default' })

export const jobs: Job[] = (Object.values(modules) as Job[]).sort((a, b) => a.title.localeCompare(b.title))
