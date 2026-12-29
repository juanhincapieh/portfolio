<template>
    <!-- One problem and how it was solved, with a drawing or the steps of the solution. -->
    <section
        class="relative isolate flex min-h-80 flex-col justify-center gap-8 overflow-hidden rounded-3xl border border-white/10 bg-neutral-900/50 p-6 sm:p-10 lg:p-14 motion-safe:reveal-on-scroll"
        :class="{ 'sm:items-end': reverse }"
        :aria-labelledby="titleId"
    >
        <div
            aria-hidden="true"
            class="absolute -top-1/2 -z-10 h-[200%] w-3/4 bg-radial-[closest-side] from-accent/15 to-transparent"
            :class="reverse ? '-right-1/4 sm:right-auto sm:-left-1/4' : '-right-1/4'"
        />
        <AboutMotif
            v-if="motif"
            :name="motif"
            class="w-64 self-end text-accent/70 sm:absolute sm:top-1/2 sm:-z-10 sm:w-60 sm:-translate-y-1/2 lg:w-104"
            :class="reverse ? 'sm:left-8 lg:left-16' : 'sm:right-8 lg:right-16'"
        />

        <div class="flex flex-col items-start gap-4" :class="flow ? 'max-w-3xl' : 'max-w-md sm:w-1/2 lg:max-w-lg'">
            <h2 :id="titleId" class="text-3xl font-extrabold text-balance text-white sm:text-4xl">{{ title }}</h2>
            <p class="text-lg leading-relaxed text-pretty text-white/70">{{ text }}</p>
            <Button
                v-if="link"
                :to="link.to"
                size="lg"
                variant="ghost"
                :icon="ArrowRight"
                class="mt-2 font-mono hover:[&_svg]:translate-x-0.5"
            >
                {{ link.label }}
            </Button>
        </div>

        <AboutFlow v-if="flow" v-bind="flow" class="mt-4" />
    </section>
</template>

<script setup lang="ts">
// Icons
import { ArrowRight } from '@lucide/vue';

// UIKit
import { Button } from '~/components/UIKit/Button';

import type { AboutStory } from '~/types/about';

defineProps<AboutStory>();

const titleId = useId();
</script>
