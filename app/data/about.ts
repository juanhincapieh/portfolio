import type { AboutBadge, AboutCard, AboutIntro, AboutStory } from '~/types/about'

/**
 * About page.
 * DRAFT: written from the experience data; rewrite the texts in your own voice.
 */
export const ABOUT_INTRO: AboutIntro = {
    headline: ['Software engineer.', 'Space lover.'],
    description: "I'm Juan Hincapie, a software engineer from Medellín. I listen to a business problem and build the solution from start to finish.",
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
        reverse: true,
    },
    {
        title: 'Every message, in real time',
        text: 'That new product needed a live chat on the WhatsApp Business API. I built it so agents get the messages of the customer they are helping as they arrive, and answer from the same place.',
        flow: {
            steps: [
                { title: 'WhatsApp', text: 'A customer sends a message.', icon: 'message' },
                { title: 'Webhook', text: 'A service receives it from Meta.', icon: 'webhook' },
                { title: 'RabbitMQ', text: 'It waits its turn in a queue.', icon: 'queue' },
                { title: 'Backend', text: 'It takes the message and saves it in the database.', icon: 'server' },
                { title: 'Agent', text: 'The message shows up at once, over WebSockets.', icon: 'agent' },
            ],
            reply: "The agent's answer goes back to the customer through Meta.",
        },
    },
    {
        title: 'I solve my own problems too',
        text: 'I wanted the cheapest way to fly, whatever the date or the airline. So I built Solara, and named it after my other passion: space.',
        motif: 'planet',
        link: { label: 'See Solara', to: '/projects' },
    },
]

export const ABOUT_BADGES: { title: string, action: string, badges: AboutBadge[] } = {
    title: 'Cloud training',
    action: 'View badge',
    badges: [
        {
            name: 'Google Cloud Fundamentals: Core Infrastructure',
            issuer: 'Google Cloud',
            date: 'June 2026',
            url: 'https://www.skills.google/public_profiles/310bdfac-fe59-4c99-8342-d3356277b128/badges/25123544',
            image: { src: '/About/Badges/google-cloud-fundamentals.webp', width: 440, height: 400 },
        },
        {
            name: 'AWS Academy Cloud Foundations',
            issuer: 'AWS',
            date: 'May 2026',
            url: 'https://www.credly.com/badges/ce28b675-1833-4466-b4ca-32116e674ebc',
            image: { src: '/About/Badges/aws-cloud-foundations.webp', width: 378, height: 400 },
        },
    ],
}
