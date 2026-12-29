export interface AboutPhoto {
    src: string
    /** Shown if `src` fails to load (e.g. the file hasn't been added yet). */
    fallbackSrc: string
    alt: string
}

export interface AboutText {
    text: string
    highlight?: boolean
}

export interface AboutIntro {
    /** Page title in the browser and search results. */
    title: string
    /** Large heading, one phrase per line. */
    headline: string[]
    /** Shown in search results. */
    description: string
    /** Large text. Each paragraph is a list of pieces, and the highlighted ones stand out. */
    paragraphs: AboutText[][]
    photo: AboutPhoto
}

/** Drawing on a card: see `AboutMotif.vue`. */
export type AboutMotif = 'conversation' | 'interface' | 'infrastructure' | 'module' | 'planet'

export interface AboutCard {
    title: string
    text: string
    motif: AboutMotif
}

export interface AboutStory extends AboutCard {
    link?: { label: string, to: string }
}
