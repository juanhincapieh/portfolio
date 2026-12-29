<template>
    <!-- Picture and text side by side; stacked on phones, picture first. -->
    <article class="grid items-center gap-6 lg:grid-cols-12 lg:gap-14">
        <!-- Out of the tab order: the text below has the same link. -->
        <component
            :is="link ? 'a' : 'div'"
            v-bind="link ? { href: link, target: '_blank', rel: 'noopener noreferrer', tabindex: -1 } : {}"
            :class="[
                'block aspect-16/10 overflow-hidden rounded-3xl border border-white/10 bg-neutral-900 transition-colors duration-300 lg:col-span-7',
                link && 'hover:border-white/30',
                flipped && 'lg:order-last',
            ]"
        >
            <img
                :src="`${image.src}-1440.webp`"
                :srcset="`${image.src}-800.webp 800w, ${image.src}-1440.webp 1440w`"
                sizes="(min-width: 80rem) 680px, (min-width: 64rem) 55vw, 100vw"
                :alt="image.alt"
                :loading="eager ? 'eager' : 'lazy'"
                width="1440"
                height="900"
                class="size-full object-cover"
            >
        </component>

        <!-- isolate: keeps the drawing's -z-10 above the page background -->
        <div class="relative isolate flex flex-col gap-5 lg:col-span-5">
            <ProjectsMotif
                v-if="motif"
                :name="motif"
                :class="[
                    'absolute -z-10 max-lg:-right-10 max-lg:-bottom-6 max-lg:w-64 lg:top-1/2 lg:w-120 lg:-translate-y-1/2',
                    flipped ? 'lg:-left-28' : 'lg:-right-28',
                ]"
            />

            <div class="flex flex-col gap-2">
                <h2 class="text-2xl font-bold text-white sm:text-3xl">{{ title }}</h2>
                <p class="text-pretty text-lg leading-relaxed text-white/70">{{ summary }}</p>
            </div>

            <ul class="flex flex-col gap-2">
                <li
                    v-for="highlight in highlights"
                    :key="highlight"
                    class="relative pl-5 leading-relaxed text-muted before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-2.5 before:bg-accent"
                >
                    {{ highlight }}
                </li>
            </ul>

            <ul class="flex flex-wrap gap-2" aria-label="Technologies">
                <li v-for="skill in technologies.map(getSkill)" :key="skill.label">
                    <TechChip :label="skill.label" :color="skill.color" />
                </li>
            </ul>

            <div class="flex flex-wrap gap-x-6">
                <a v-if="url" :href="url" target="_blank" rel="noopener noreferrer" :class="LINK">
                    {{ displayUrl }}
                    <ArrowUpRight class="size-4 shrink-0" aria-hidden="true" />
                </a>
                <a
                    v-if="repo"
                    :href="repo"
                    :aria-label="`${title} on GitHub`"
                    target="_blank"
                    rel="noopener noreferrer"
                    :class="LINK"
                >
                    <BrandIcon name="github" class="size-4" />
                    GitHub
                    <ArrowUpRight class="size-4 shrink-0" aria-hidden="true" />
                </a>
            </div>
        </div>
    </article>
</template>

<script setup lang="ts">
// UIKit
import { BrandIcon } from '~/components/UIKit/BrandIcon';
import { TechChip } from '~/components/UIKit/TechChip';

import type { Project } from '~/types/project';

// Icons
import { ArrowUpRight } from '@lucide/vue';

const props = defineProps<Project & {
    /** Picture on the right (desktop). */
    flipped?: boolean
    /** Load the picture right away: only for the first row. */
    eager?: boolean
}>();

// 44px tall: comfortable to tap.
const LINK = 'flex h-11 items-center gap-1.5 font-mono text-sm text-accent transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent';

const link = computed(() => props.url ?? props.repo);

/** "https://pegaso.dev/" → "pegaso.dev" */
const displayUrl = computed(() => props.url?.replace(/^https?:\/\//, '').replace(/\/$/, ''));
</script>
