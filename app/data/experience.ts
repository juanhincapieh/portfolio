import type { Experience } from '~/types/experience'

export const EXPERIENCE: Experience[] = [
    {
        company: "Globant",
        motif: "code",
        logos: ["Vue", "TypeScript", "Bootstrap", ".NET", "Azure", "Claude"],
        roles: [
            {
                role: "Software Engineer",
                location: "Medellín, Colombia",
                startDate: "Sep. 2026",
                endDate: "Present",
                summary: 'Building responsive, reusable interfaces for a customer management platform, across Vue 2 and Vue 3 codebases connected to .NET services.',
                description: 'Software Engineer on a customer management platform, building and maintaining features across both Vue 2 and Vue 3 codebases. I craft responsive, reusable interfaces with Bootstrap and TypeScript, integrating them with .NET services to deliver reliable workflows for managing client data and relationships.'
            }
        ]
    },
    {
        company: "Unergy",
        motif: "solar",
        logos: ["Nuxt", "Flutter", "Django", "PostgreSQL", "Docker", "AWS", "GCP", "Claude"],
        roles: [
            {
                role: "Lead Software Developer",
                location: "Medellín, Colombia",
                startDate: "Feb. 2026",
                endDate: "Sep. 2026",
                summary: 'Built APIs with Django and Express and frontends in Nuxt 4, and automated the CI/CD pipelines and infrastructure that run them.',
                description: 'Versatile Full Stack Developer & DevOps Specialist experienced in architecting scalable APIs with Django and Express, alongside modern frontends in Nuxt 4. I bridge the gap between code and infrastructure by automating CI/CD pipelines, managing GCP/on-premise networks, and ensuring high availability through Docker and NGINX for robust, production-ready applications.'
            },
            {
                role: "Frontend Developer",
                location: "Medellín, Colombia",
                startDate: "Oct. 2025",
                endDate: "Feb. 2026",
                summary: 'Built Flutter mobile apps and Nuxt platforms, and led an overhaul of the network infrastructure and DevOps pipelines.',
                description: 'Frontend Developer & Infrastructure Lead with a focus on high-performance systems. I architected custom Flutter mobile apps and scalable Vue 3/Nuxt platforms, while simultaneously leading a strategic overhaul of network infrastructure and DevOps pipelines across AWS/GCP to maximize team efficiency and system reliability.'
            }
        ]
    },
    {
        company: "Universidad Nacional de Colombia",
        motif: "diagram",
        logos: ["Svelte", "Node.js", "Firebase", "Figma"],
        roles: [
            {
                role: "Teaching Assistant - Software Engineering Course",
                location: "Medellín, Colombia",
                startDate: "Aug. 2025",
                endDate: "Dec. 2025",
                summary: 'Mentored student teams through the full software lifecycle, with workshops on UML modeling, requirements and Scrum.',
                description: 'Mentored student teams through the full software development lifecycle, leading workshops on UML modeling and requirements elicitation. I specialized in bridging academic projects with industry standards by guiding the practical application of SCRUM and ensuring high-quality software analysis and deliverables.'
            },
            {
                role: "Lead Software Developer",
                location: "Medellín, Colombia",
                startDate: "Sep. 2024",
                endDate: "Jul. 2025",
                summary: 'Led a university web platform from start to finish, and ran the project as Scrum Master.',
                description: "Led the end-to-end development of a university web platform, ensuring seamless frontend-backend integration with Svelte and Apps Script. As Scrum Master, I optimized delivery timelines through agile methodologies and established a robust technical foundation using detailed UML design and consistent software requirements."
            }
        ]
    }
]
