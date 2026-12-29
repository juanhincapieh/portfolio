import type { AboutCard, AboutIntro, AboutStory } from '~/types/about'

/**
 * About page.
 * DRAFT: written from the experience data; rewrite the texts in your own voice.
 */
export const ABOUT_INTRO: AboutIntro = {
    title: 'About me',
    headline: ['Software engineer.', 'Space lover.'],
    description: "I'm Juan, a software engineer from Medellín. I listen to a business problem and build the solution from start to finish.",
    paragraphs: [
        [
            { text: "I'm Juan, from Medellín. I listen to a " },
            { text: 'business problem', highlight: true },
            { text: ', work out what it really needs, and ' },
            { text: 'build the solution from start to finish', highlight: true },
            { text: ': the screen people use, the API behind it and the server it runs on.' },
        ],
        [
            { text: 'I led a web platform for my ' },
            { text: 'university', highlight: true },
            { text: ', grew into lead developer at ' },
            { text: 'Unergy', highlight: true },
            { text: ', and today I build at ' },
            { text: 'Globant', highlight: true },
            { text: '.' },
        ],
    ],
    photo: {
        // Wide, casual photo (16:9, at least 1600 px wide; cropped to 4:3 on phones).
        src: '/About/juan.webp',
        fallbackSrc: '/Hero/juan.webp',
        alt: 'Juan Hincapie sitting on a white wall by the sea',
    },
}

export const ABOUT_WORK: { title: string, cards: AboutCard[] } = {
    title: 'From problem to production',
    cards: [
        {
            title: 'Listen',
            text: 'I start with the people who have the problem, and we agree on what to solve before I write any code.',
            motif: 'conversation',
        },
        {
            title: 'Build',
            text: 'The whole solution, from the interface to the data, in whatever stack fits best and with AI to move fast.',
            motif: 'interface',
        },
        {
            title: 'Run',
            text: 'I put it in production, keep it running, and improve it with what people need next.',
            motif: 'infrastructure',
        },
    ],
}

export const ABOUT_STORIES: AboutStory[] = [
    {
        title: "When the tool didn't fit",
        text: 'A company was paying for a very limited SaaS. I replaced it with one built from scratch around its core business, and integrated it with its own platform.',
        motif: 'module',
    },
    {
        title: 'I solve my own problems too',
        text: 'I wanted the cheapest way to fly, whatever the date or the airline. So I built Solara, and named it after my other passion: space.',
        motif: 'planet',
        link: { label: 'See Solara', to: '/projects' },
    },
]
