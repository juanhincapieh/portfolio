<template>
    <!-- The photo as an eclipse: a light behind it that shows most at the top right. -->
    <div class="relative isolate mx-auto my-4 aspect-square w-60 sm:my-8 sm:w-88 lg:w-full lg:max-w-116">
        <div aria-hidden="true" class="absolute inset-0 -z-10">
            <!-- Corona: wide and faint, then close and bright. On phones, as wide as the screen and no more. -->
            <div
                :class="[
                    'absolute -inset-1/3 -translate-y-[6%] bg-radial from-accent/30 from-45% via-accent/8 via-55% to-transparent to-70% sm:translate-x-[6%]',
                    'max-sm:inset-x-[calc(50%-50vw)] max-sm:bg-radial-[circle_17.7rem_at_calc(50%+1.5rem)_50%]',
                ]"
            />
            <div :class="['absolute -inset-2 rounded-full blur-xl sm:-inset-3 sm:blur-2xl', LIGHT]" />
            <!-- Edge of light -->
            <div :class="['absolute -inset-0.5 rounded-full sm:-inset-[3px]', LIGHT]" />
        </div>

        <img
            :src="src"
            :alt="alt"
            width="464"
            height="464"
            fetchpriority="high"
            class="size-full rounded-full object-cover"
        >
    </div>
</template>

<script setup lang="ts">
import type { Portrait } from '~/types/profile';

defineProps<Portrait>();

// Around the circle: brightest at 45deg (top right), gone at the bottom left.
const LIGHT = 'bg-[conic-gradient(from_45deg,#fff,var(--color-accent)_12%,transparent_38%,transparent_62%,var(--color-accent)_88%,#fff)]';
</script>
