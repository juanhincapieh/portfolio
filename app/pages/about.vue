<template>
    <div class="flex flex-col gap-24 pb-24 lg:gap-32">
        <!-- isolate: keeps HeroBackground's -z-10 above the page background -->
        <div class="relative isolate pt-32">
            <HeroBackground />
            <AboutIntro />
        </div>
        <AboutWork />
        <div class="flex flex-col gap-6">
            <AboutStory v-for="(story, index) in ABOUT_STORIES" :key="story.title" v-bind="story" :reverse="index % 2 === 0" />
        </div>
    </div>
</template>

<script setup lang="ts">
import { ABOUT_INTRO, ABOUT_STORIES } from '~/data/about';
import { PROFILE } from '~/data/profile';

const title = `${ABOUT_INTRO.title} | ${PROFILE.name}`;

useSeoMeta({
    title,
    description: ABOUT_INTRO.description,
    ogTitle: title,
    ogDescription: ABOUT_INTRO.description,
});
</script>
