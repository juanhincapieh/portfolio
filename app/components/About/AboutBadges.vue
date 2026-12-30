<template>
    <!-- Courses with a public badge. Each card opens the page that proves it. -->
    <section class="flex flex-col gap-10" aria-labelledby="about-badges-title">
        <h2 id="about-badges-title" class="text-4xl font-extrabold text-white sm:text-5xl">
            {{ ABOUT_BADGES.title }}
        </h2>

        <ul class="grid gap-6 lg:grid-cols-2">
            <li v-for="badge in ABOUT_BADGES.badges" :key="badge.url" class="motion-safe:reveal-on-scroll">
                <a
                    :href="badge.url"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="group flex h-full items-center gap-5 rounded-3xl border border-white/10 bg-neutral-900/50 p-6 transition-colors duration-200 hover:border-white/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:gap-8 sm:p-8"
                >
                    <span class="flex w-24 shrink-0 justify-center sm:w-36">
                        <img
                            :src="badge.image.src"
                            :width="badge.image.width"
                            :height="badge.image.height"
                            alt=""
                            loading="lazy"
                            class="h-auto max-h-36 w-auto max-w-full rounded-md"
                        >
                    </span>
                    <span class="flex min-w-0 flex-col gap-2">
                        <span class="text-sm text-white/60 sm:text-base">{{ badge.issuer }} · {{ badge.date }}</span>
                        <span class="text-lg leading-snug font-bold text-balance text-white sm:text-2xl">{{ badge.name }}</span>
                        <span class="mt-1 flex items-center gap-1.5 font-mono text-sm text-accent">
                            {{ ABOUT_BADGES.action }}
                            <ArrowUpRight class="size-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                            <span class="sr-only">(opens in a new tab)</span>
                        </span>
                    </span>
                </a>
            </li>
        </ul>
    </section>
</template>

<script setup lang="ts">
// Icons
import { ArrowUpRight } from '@lucide/vue';

import { ABOUT_BADGES } from '~/data/about';
</script>
