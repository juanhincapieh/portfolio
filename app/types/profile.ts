export type SocialPlatform = 'github' | 'linkedin' | 'instagram'

export interface Social {
    platform: SocialPlatform
    label: string
    url: string
}

export interface Portrait {
    src: string
    alt: string
}

export interface Profile {
    name: string
    role: string
    tagline: string
    /** Shown in search results and when someone shares the link. */
    description: string
    /** First professional role, as `YYYY-MM`. Used to compute years of experience. */
    careerStart: string
    portrait: Portrait
    socials: Social[]
    /** Public path to the CV file (under /public). */
    cvUrl: string
}

export interface ProfileStat {
    value: string
    label: string
}
