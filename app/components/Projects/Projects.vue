<template>
    <section class="flex flex-col gap-14 lg:gap-20" aria-labelledby="projects-title">
        <header class="flex flex-col gap-4 motion-safe:animate-fade-up">
            <h1 id="projects-title" class="text-4xl font-extrabold text-white sm:text-5xl">
                {{ PROJECTS_PAGE.title }}
            </h1>
            <p class="max-w-xl text-balance text-lg text-muted">
                {{ PROJECTS_PAGE.intro }}
            </p>
        </header>

        <!-- Pictures alternate sides, so each project stands on its own. -->
        <ul class="flex flex-col gap-20 lg:gap-28">
            <li v-for="(project, index) in PROJECTS" :key="project.title" class="motion-safe:reveal-on-scroll">
                <ProjectsRow v-bind="project" :flipped="index % 2 === 1" :eager="index === 0" />
            </li>
        </ul>
    </section>
</template>

<script setup lang="ts">
import { PROJECTS, PROJECTS_PAGE } from '~/data/projects';
</script>
