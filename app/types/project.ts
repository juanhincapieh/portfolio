export interface ProjectImage {
    /** Path without size or extension: `<src>-1440.webp` and `<src>-800.webp`, both 16:10. */
    src: string
    alt: string
}

/** Drawing behind the project's text: see `ProjectsMotif.vue`. */
export type ProjectMotif = 'blossom' | 'flight' | 'lotus'

export interface Project {
    title: string
    /** One sentence: what it is and who it's for. */
    summary: string
    /** Two or three short facts worth noticing. */
    highlights: string[]
    /** Labels match `data/skills.ts` to get a color. */
    technologies: string[]
    /** Screenshot or photo. */
    image: ProjectImage
    motif?: ProjectMotif
    /** Live site, if deployed. */
    url?: string
    /** GitHub repository, if public. */
    repo?: string
}
