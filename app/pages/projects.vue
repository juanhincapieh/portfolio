<template>
    <div class="pt-32 pb-36 lg:pb-52">
        <Projects />
    </div>
</template>

<script setup lang="ts">
import { PROFILE } from '~/data/profile';
import { PROJECTS_PAGE } from '~/data/projects';

const title = `${PROJECTS_PAGE.title} | ${PROFILE.name}`;

usePageSeo({ title, description: PROJECTS_PAGE.intro, path: '/projects' });
</script>
