import { PROFILE } from '~/data/profile';

/** Links and pictures must be complete addresses: apps read them outside the site. */
const SITE_URL = 'https://juanhincapieh.dev';

interface PageSeo {
    title: string
    description: string
    /** Address of the page, without a slash at the end (e.g. `/about`). */
    path: string
}

/** Title and description for search results, and the card shown when someone shares the link. */
export function usePageSeo({ title, description, path }: PageSeo) {
    const url = `${SITE_URL}${path}`;

    useSeoMeta({
        title,
        description,
        ogType: 'website',
        ogSiteName: PROFILE.name,
        ogLocale: 'en_US',
        ogUrl: url,
        ogTitle: title,
        ogDescription: description,
        // Made from docs/og-image.html.
        ogImage: { url: `${SITE_URL}/og.jpg`, width: 1200, height: 630, type: 'image/jpeg', alt: `${PROFILE.name}: from problem to production` },
        twitterCard: 'summary_large_image',
    });
    useHead({ link: [{ rel: 'canonical', href: url }] });
}
