import type { Project } from '~/types/project'

/** Copy for the Projects page header. */
export const PROJECTS_PAGE = {
    title: 'Projects',
    intro: 'Things I have built, what they do, and the tools behind them.',
}

export const PROJECTS: Project[] = [
    {
        title: 'Serenus',
        description: 'Winner of the OmegaLab 2025 hackathon by NOVA EAFIT and Globant. A platform for universities in Medellín that detects early signs of academic stress, using Gemini to analyze student journals and recommend personalized tools like guided meditation and study planning, plus preventive support through a chatbot.',
        technologies: ['React', 'TypeScript', 'Django', 'Python', 'Tailwind', 'Gemini'],
        repo: 'https://github.com/juanhincapieh/serenus',
    },
    {
        title: 'Ani Soto Portfolio',
        description: 'Portfolio website for the Medellín fashion designer Ani Soto. Scrolling the home page walks visitors through a 3D garden and house generated in code with Three.js, with a room for each collection. Project galleries read photos, videos and PDFs straight from a Cloudflare R2 bucket, so new work goes live without a deploy. Bilingual (English and Spanish), server-rendered on Cloudflare Workers, and tuned for iPhone.',
        technologies: ['Nuxt', 'Vue', 'TypeScript', 'Three.js', 'GSAP', 'Tailwind', 'Cloudflare'],
        url: 'https://anisoto.com',
    },
    {
        title: 'Solara',
        description: 'A private, invitation-only web app that finds extremely cheap flights from any airport. It searches flexible dates across months, sorts results by total price in Colombian pesos, warns about baggage fees and difficult layovers, and keeps the price history of saved routes. Installable on phones with passkey sign-in, and served by a Cloudflare Worker that reaches the Django API through a private tunnel.',
        technologies: ['Nuxt', 'Vue', 'TypeScript', 'Tailwind', 'Django', 'Python', 'PostgreSQL', 'Celery', 'Redis', 'Docker', 'Cloudflare'],
        url: 'https://solara.juanhincapieh.dev',
    },
]
