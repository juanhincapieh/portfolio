<template>
    <!-- Decorative: a line drawing of the work done at each company. Colored by `text-*` on the parent. -->
    <svg
        aria-hidden="true"
        viewBox="0 0 320 240"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linejoin="round"
        stroke-linecap="round"
        class="pointer-events-none"
    >
        <!-- Code editor with a component open, and a tag in front -->
        <g v-if="name === 'code'">
            <rect x="8" y="8" width="272" height="196" rx="12" />
            <path d="M8 38H280M26 23h.01M38 23h.01M50 23h.01M76 38V20a6 6 0 0 1 6-6H146a6 6 0 0 1 6 6V38M92 26H136M42 38V204" />
            <path v-for="(line, index) in CODE_LINES" :key="index" :d="line" :transform="`translate(0 ${56 + index * 18})`" />
            <g transform="translate(196 140)">
                <rect width="116" height="92" rx="12" class="fill-neutral-950" />
                <path d="M38 28L18 46L38 64M78 28L98 46L78 64M65 22L51 70" stroke-width="3" />
            </g>
        </g>

        <!-- Sun over solar panels -->
        <g v-else-if="name === 'solar'">
            <circle cx="238" cy="62" r="26" />
            <path v-for="n in 12" :key="n" d="M238 24V10" :transform="`rotate(${n * 30} 238 62)`" />
            <path d="M12 220H232L276 120H76Z" />
            <path d="M33.3 186.7H246.7M54.7 153.3H261.3M56 220L116 120M100 220L156 120M144 220L196 120M188 220L236 120" />
            <path d="M122 220V236M96 236H148" />
        </g>

        <!-- Class diagram: the software engineering course and the platform's design -->
        <g v-else>
            <path d="M160 70V112M70 144V112H250V144" />
            <path d="M160 70l-9 15h18Z" class="fill-neutral-950" />
            <g v-for="box in UML_BOXES" :key="box" :transform="`translate(${box})`">
                <rect width="116" height="62" rx="8" />
                <path d="M0 22H116M36 11H80M12 35H70M12 48H54" />
            </g>
        </g>
    </svg>
</template>

<script setup lang="ts">
import type { ExperienceMotif } from '~/types/experience';

defineProps<{ name: ExperienceMotif }>();

// Each line: its number, then the code, as dashes at y 0.
const CODE_LINES = [
    'M22 0H28M56 0H100',
    'M22 0H28M70 0H92M100 0H150M158 0H186',
    'M22 0H28M84 0H118M126 0H204',
    'M22 0H28M84 0H106M114 0H160M168 0H240',
    'M22 0H28M84 0H138M146 0H172',
    'M22 0H28M70 0H98',
    'M22 0H28M70 0H112M120 0H170',
    'M22 0H28M56 0H104',
];
const UML_BOXES = ['102 8', '12 144', '192 144'];
</script>
