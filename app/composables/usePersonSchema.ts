import { EXPERIENCE } from '~/data/experience';
import { PROFILE } from '~/data/profile';

const PERSON_ID = `${SITE_URL}/#person`;

/**
 * Tells search engines who the site is about, and which profiles on other sites are the same person.
 * `profile` is for the page about the person; the home page describes the website.
 */
export function usePersonSchema(page: 'website' | 'profile') {
    const person = {
        '@type': 'Person',
        '@id': PERSON_ID,
        name: PROFILE.name,
        alternateName: ['Juan Hincapié', 'juanhincapieh'],
        url: `${SITE_URL}/`,
        image: `${SITE_URL}${PROFILE.portrait.src}`,
        description: PROFILE.tagline,
        jobTitle: EXPERIENCE[0]?.roles[0]?.role,
        worksFor: { '@type': 'Organization', name: EXPERIENCE[0]?.company },
        alumniOf: { '@type': 'CollegeOrUniversity', name: 'Universidad Nacional de Colombia' },
        homeLocation: { '@type': 'Place', name: 'Medellín, Colombia' },
        sameAs: PROFILE.socials.map(({ url }) => url),
    };
    const about = page === 'website'
        ? { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, name: PROFILE.name, url: `${SITE_URL}/`, inLanguage: 'en', publisher: { '@id': PERSON_ID } }
        : { '@type': 'ProfilePage', url: `${SITE_URL}/about`, inLanguage: 'en', mainEntity: { '@id': PERSON_ID } };

    useHead({
        script: [{
            type: 'application/ld+json',
            innerHTML: JSON.stringify({ '@context': 'https://schema.org', '@graph': [about, person] }),
        }],
    });
}
