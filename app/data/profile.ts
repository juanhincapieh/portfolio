import type { Profile } from '~/types/profile'

export const PROFILE: Profile = {
    name: 'Juan Hincapie',
    role: 'Full Stack Engineer',
    tagline: 'I listen to a business problem and build the solution from start to finish.',
    description: 'Juan Hincapie, software engineer in Medellín, Colombia. I listen to a business problem and build the solution from start to finish.',
    careerStart: '2024-09',
    portrait: {
        src: '/Hero/juan.webp',
        alt: 'Portrait of Juan Hincapie',
    },
    socials: [
        { platform: 'github', label: 'GitHub', url: 'https://github.com/juanhincapieh' },
        { platform: 'linkedin', label: 'LinkedIn', url: 'https://linkedin.com/in/juanhincapieh' },
        { platform: 'instagram', label: 'Instagram', url: 'https://instagram.com/juanhincapieh' },
    ],
    cvUrl: '/Files/cv.pdf',
}
