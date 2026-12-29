import type { TechLogoName } from '~/data/techLogos'

export interface Role {
    role: string
    location: string
    startDate: string
    /** Use `'Present'` for the current role. */
    endDate: string
    /** One sentence, for the home page. */
    summary: string
    /** Full text, for the About page. */
    description: string
}

/** Drawing next to the company on the home page: see `HomeExperienceMotif.vue`. */
export type ExperienceMotif = 'code' | 'solar' | 'diagram'

export interface Experience {
    company: string
    motif: ExperienceMotif
    /** Main technologies, drawn on the home page: see `TechLogo`. */
    logos: TechLogoName[]
    roles: Role[]
}
