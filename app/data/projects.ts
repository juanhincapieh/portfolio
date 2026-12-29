import type { Project } from '~/types/project'

/** Copy for the Projects page header. */
export const PROJECTS_PAGE = {
    title: 'Projects',
    intro: 'A house you can walk through, a cheap flight finder and a hackathon winner.',
}

export const PROJECTS: Project[] = [
    {
        title: 'Ani Soto Portfolio',
        summary: 'Portfolio website for a Medellín fashion designer, with a home page you walk through.',
        highlights: [
            '3D garden and house generated in code, driven by scroll',
            'Galleries read from a Cloudflare R2 bucket, so new work needs no deploy',
            'Bilingual, server-rendered and tuned for iPhone',
        ],
        technologies: ['Nuxt', 'Vue', 'TypeScript', 'Three.js', 'GSAP', 'Tailwind', 'Cloudflare'],
        image: {
            src: '/Showcase/ani-soto',
            alt: 'The 3D house of the home page, among cherry trees, with a cat at the door',
        },
        motif: 'blossom',
        url: 'https://anisoto.com',
    },
    {
        title: 'Solara',
        logo: { src: '/Showcase/solara-logo.svg', width: 145, height: 34 },
        summary: 'A private, invitation-only app that finds extremely cheap flights from any airport.',
        highlights: [
            'Flexible dates across months, sorted by total price in Colombian pesos',
            'Warns about baggage fees and difficult layovers, and keeps price history',
            'Installs on phones, with passkey sign-in',
        ],
        technologies: ['Nuxt', 'TypeScript', 'Django', 'PostgreSQL', 'Celery', 'Redis', 'Docker', 'Cloudflare'],
        image: {
            src: '/Showcase/solara',
            alt: 'Flight search in Solara, with the prices of recent searches',
        },
        motif: 'flight',
        url: 'https://solara.juanhincapieh.dev',
    },
    {
        title: 'Serenus',
        logo: { src: '/Showcase/serenus-logo.webp', width: 150, height: 44 },
        summary: 'A platform that helps universities in Medellín detect early signs of academic stress.',
        highlights: [
            'Winner of the OmegaLab 2025 hackathon by NOVA EAFIT and Globant',
            'Gemini analyzes student journals and recommends meditation or study planning',
            'Preventive support through a chatbot',
        ],
        technologies: ['React', 'TypeScript', 'Django', 'Python', 'Tailwind', 'Gemini'],
        image: {
            src: '/Showcase/serenus',
            alt: 'The Serenus team presenting the project on stage at Universidad EAFIT',
        },
        motif: 'lotus',
        repo: 'https://github.com/juanhincapieh/serenus',
    },
]
