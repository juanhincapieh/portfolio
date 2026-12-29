<template>
    <!--
        Decorative: the moon rising behind a laptop with code on it. The laptop stands on the bottom of the
        drawing, so place it right on top of an edge. Colored by `text-*` on the parent.
    -->
    <svg
        aria-hidden="true"
        viewBox="0 0 320 240"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linejoin="round"
        stroke-linecap="round"
        class="pointer-events-none"
    >
        <!-- Moon -->
        <circle cx="214" cy="80" r="70" class="fill-accent/10" />
        <g class="opacity-70">
            <circle cx="192" cy="46" r="13" />
            <circle cx="236" cy="66" r="8" />
            <circle cx="222" cy="30" r="5" />
            <circle cx="264" cy="96" r="9" />
            <path d="M164 70h.01M210 74h.01M254 46h.01M262 124h.01" stroke-width="4" />
        </g>

        <!-- Stars -->
        <path v-for="star in STARS" :key="star" d="M0 -8Q0 0 8 0Q0 0 0 8Q0 0 -8 0Q0 0 0 -8Z" :transform="star" />
        <path d="M112 24h.01M38 108h.01M302 34h.01M306 150h.01" stroke-width="3" />

        <!-- Laptop -->
        <rect x="64" y="98" width="184" height="126" rx="12" class="fill-neutral-950" />
        <rect x="74" y="108" width="164" height="106" rx="5" />
        <path d="M34 224H278q0 15 -16 15H50q-16 0 -16 -15Z" class="fill-neutral-950" />
        <path d="M134 224q0 6 7 6H171q7 0 7 -6" />

        <!-- Code -->
        <path d="M90 126H112M122 126H158M102 142H138M148 142H198M102 158H122M132 158H176M114 174H168M102 190H130" class="opacity-80" stroke-width="3" />
        <path d="M206 172L196 182L206 192M216 172L226 182L216 192" />
    </svg>
</template>

<script setup lang="ts">
const STARS = ['translate(72 60)', 'translate(24 56) scale(.6)', 'translate(300 92) scale(.7)'];
</script>
