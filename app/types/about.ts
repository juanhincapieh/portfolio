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

/** Icon of a step: see `AboutFlow.vue`. */
export type AboutFlowIcon = 'message' | 'webhook' | 'queue' | 'server' | 'agent'

export interface AboutFlow {
    steps: { title: string, text: string, icon: AboutFlowIcon }[]
    /** What happens on the way back. */
    reply: string
}

export interface AboutStory {
    title: string
    text: string
    /** Drawing next to the text. */
    motif?: AboutMotif
    /** Puts the drawing on the left. */
    reverse?: boolean
    /** Steps shown under the text, instead of a drawing. */
    flow?: AboutFlow
    link?: { label: string, to: string }
}

/** A finished course, with its badge and the public page that proves it. */
export interface AboutBadge {
    name: string
    issuer: string
    date: string
    url: string
    image: { src: string, width: number, height: number }
}
