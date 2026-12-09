import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { cvConfig } from '../content/cv'
import { cvConfigDe } from '../content/cv.de'

const shape = (roles: { highlights: unknown[] }[]) => roles.map(role => role.highlights.length)

describe('CV content', () => {
  it('ships a PDF for every download', () => {
    for (const file of cvConfig.downloads) expect(existsSync(join(process.cwd(), 'public', file.src)), file.src).toBe(true)
  })
  it('keeps the German version in step with the English one', () => {
    expect(shape(cvConfigDe.experience)).toEqual(shape(cvConfig.experience))
    expect(shape(cvConfigDe.earlier)).toEqual(shape(cvConfig.earlier))
    expect(cvConfigDe.experience.map(role => role.period.slice(0, 7))).toEqual(cvConfig.experience.map(role => role.period.slice(0, 7)))
    for (const key of ['education', 'projects', 'certifications', 'skills', 'languages'] as const) expect(cvConfigDe[key].length, key).toBe(cvConfig[key].length)
  })
})
