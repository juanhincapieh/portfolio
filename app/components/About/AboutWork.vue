<template>
    <section class="flex flex-col gap-10" aria-labelledby="about-work-title">
        <h2 id="about-work-title" class="text-4xl font-extrabold text-white sm:text-5xl">
            {{ ABOUT_WORK.title }}
        </h2>

        <ul class="grid gap-6 lg:grid-cols-3">
            <li
                v-for="card in ABOUT_WORK.cards"
                :key="card.title"
                class="flex flex-col gap-8 rounded-3xl border border-white/10 bg-neutral-900/50 p-6 sm:p-8 max-lg:sm:flex-row max-lg:sm:items-center motion-safe:reveal-on-scroll"
            >
                <AboutMotif :name="card.motif" class="w-44 shrink-0 text-accent/60 lg:w-52" />
                <div class="flex flex-col gap-2">
                    <h3 class="text-2xl font-bold text-white">{{ card.title }}</h3>
                    <p class="text-pretty leading-relaxed text-white/70 sm:text-lg">{{ card.text }}</p>
                </div>
            </li>
        </ul>
    </section>
</template>

<script setup lang="ts">
import { ABOUT_WORK } from '~/data/about';
</script>
