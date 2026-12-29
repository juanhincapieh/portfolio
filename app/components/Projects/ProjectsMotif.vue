<template>
    <!-- Decorative: a large, faint drawing of what each project is about. -->
    <svg
        aria-hidden="true"
        viewBox="0 0 480 480"
        fill="none"
        stroke-width="1.5"
        stroke-linejoin="round"
        stroke-linecap="round"
        class="pointer-events-none overflow-visible opacity-45 lg:opacity-60"
    >
        <!-- Cherry blossoms, with loose petals falling -->
        <g v-if="name === 'blossom'" class="stroke-[#f5a9b8]/35">
            <g v-for="flower in FLOWERS" :key="flower.at" :transform="`translate(${flower.at}) rotate(${flower.turn}) scale(${flower.scale})`">
                <path v-for="n in 5" :key="n" :d="CHERRY_PETAL" :transform="`rotate(${n * 72})`" vector-effect="non-scaling-stroke" />
                <path v-for="n in 5" :key="`s${n}`" d="M0 -12V-38" :transform="`rotate(${n * 72 + 36})`" vector-effect="non-scaling-stroke" />
                <circle r="9" vector-effect="non-scaling-stroke" />
            </g>
            <path v-for="petal in LOOSE_PETALS" :key="petal" :d="CHERRY_PETAL" :transform="petal" vector-effect="non-scaling-stroke" />
        </g>

        <!-- A plane on its route -->
        <g v-else-if="name === 'flight'" class="stroke-accent/40">
            <path d="M40 420C50 200 190 14 362 14" stroke-dasharray="3 11" />
            <circle cx="40" cy="420" r="7" />
            <circle cx="40" cy="420" r="20" class="stroke-accent/20" />
            <path :d="PLANE" transform="translate(410 14) rotate(90) scale(1.3)" vector-effect="non-scaling-stroke" />
        </g>

        <!-- Lotus, as in the Serenus logo. Sits below the tech logos, lower where the column is narrow -->
        <g v-else transform="translate(318 472) scale(.52)" class="lg:max-xl:translate-y-16">
            <path
                v-for="petal in LOTUS"
                :key="petal.turn"
                :d="LOTUS_PETAL"
                :transform="`rotate(${petal.turn}) scale(${petal.scale})`"
                :class="petal.color"
                vector-effect="non-scaling-stroke"
            />
            <path d="M-190 40H190M-120 66H120M-50 92H50" class="stroke-[#5ce1e6]/25" />
        </g>
    </svg>
</template>

<script setup lang="ts">
import type { ProjectMotif } from '~/types/project';

defineProps<{ name: ProjectMotif }>();

// Petals grow upwards from 0,0.
const CHERRY_PETAL = 'M0 0C-44 -26 -46 -84 -14 -104L0 -92L14 -104C46 -84 44 -26 0 0Z';
const LOTUS_PETAL = 'M0 0C-58 -60 -52 -150 0 -230C52 -150 58 -60 0 0Z';
// Seen from above, nose up, centered on 0,0.
const PLANE = 'M0 -40C5 -40 7 -32 7 -24V-10L40 12V20L7 10V26L17 34V40L0 35L-17 40V34L-7 26V10L-40 20V12L-7 -10V-24C-7 -32 -5 -40 0 -40Z';

const FLOWERS = [
    { at: '385 70', turn: 12, scale: 1.2 },
    { at: '270 440', turn: -20, scale: 0.6 },
];
const LOOSE_PETALS = [
    'translate(215 20) rotate(40) scale(.3)',
    'translate(400 330) rotate(-65) scale(.38)',
    'translate(440 430) rotate(110) scale(.28)',
];
// Back to front.
const LOTUS = [
    { turn: -72, scale: 0.86, color: 'stroke-[#5ce1e6]/35' },
    { turn: 72, scale: 0.86, color: 'stroke-[#5ce1e6]/35' },
    { turn: -36, scale: 0.95, color: 'stroke-[#7088ff]/45' },
    { turn: 36, scale: 0.95, color: 'stroke-[#7088ff]/45' },
    { turn: 0, scale: 1.05, color: 'stroke-[#38b6ff]/40' },
];
</script>
