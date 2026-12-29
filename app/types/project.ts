import type { TechLogoName } from '~/data/techLogos'

export interface ProjectImage {
    /** Path without size or extension: `<src>-1440.webp` and `<src>-800.webp`, both 16:10. */
    src: string
    alt: string
}

/** Shown at this size, in CSS pixels. Must read well on the dark background. */
export interface ProjectLogo {
    src: string
    width: number
    height: number
}

/** Drawing behind the project's text: see `ProjectsMotif.vue`. */
export type ProjectMotif = 'blossom' | 'flight' | 'lotus'

export interface Project {
    title: string
    /** Shown instead of the title, which becomes its alt text. */
    logo?: ProjectLogo
    /** One sentence: what it is and who it's for. */
    summary: string
    /** Two or three short facts worth noticing. */
    highlights: string[]
    /** Shown as logos: names from `data/techLogos.ts`. */
    technologies: TechLogoName[]
    /** Screenshot or photo. */
    image: ProjectImage
    motif?: ProjectMotif
    /** Live site, if deployed. */
    url?: string
    /** GitHub repository, if public. */
    repo?: string
}
