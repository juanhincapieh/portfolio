<template>
    <!-- Decorative line drawings, like the ones in Experience. Colored by `text-*` on the parent. -->
    <svg
        aria-hidden="true"
        :viewBox="name === 'planet' || name === 'module' ? '0 0 360 260' : '0 0 220 150'"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linejoin="round"
        stroke-linecap="round"
        class="pointer-events-none"
    >
        <!-- A conversation: a question, and an answer with the points agreed -->
        <g v-if="name === 'conversation'">
            <path d="M16 6H112a14 14 0 0 1 14 14V62a14 14 0 0 1 -14 14H46L26 94V76H16a14 14 0 0 1 -14 -14V20a14 14 0 0 1 14 -14Z" />
            <path d="M54 32a10 10 0 1 1 14 9q-4 2 -4 8M64 58h.01" stroke-width="2.5" />
            <path d="M104 48H200a14 14 0 0 1 14 14V112a14 14 0 0 1 -14 14H194V144L174 126H104a14 14 0 0 1 -14 -14V62a14 14 0 0 1 14 -14Z" class="fill-neutral-900" />
            <path d="M108 68l5 5l9 -10M108 88l5 5l9 -10M108 108l5 5l9 -10M134 69H194M134 89H180M134 109H188" />
        </g>

        <!-- A page on a computer and on a phone -->
        <g v-else-if="name === 'interface'">
            <rect x="2" y="8" width="176" height="122" rx="10" />
            <path d="M2 32H178M16 20h.01M26 20h.01M36 20h.01" />
            <path d="M18 52H78M18 66H64M18 78H70" />
            <rect x="18" y="94" width="34" height="16" rx="8" />
            <rect x="94" y="48" width="68" height="62" rx="8" />
            <rect x="150" y="46" width="62" height="100" rx="12" class="fill-neutral-900" />
            <path d="M174 56H188M162 104H200M162 116H188" />
            <rect x="162" y="68" width="38" height="26" rx="5" />
        </g>

        <!-- Servers connected to the cloud -->
        <g v-else-if="name === 'infrastructure'">
            <g v-for="y in [12, 56, 100]" :key="y" :transform="`translate(2 ${y})`">
                <rect width="96" height="34" rx="8" />
                <path d="M16 17h.01M27 17h.01M56 17H82" />
            </g>
            <path d="M50 46V56M50 90V100M98 73H118" />
            <path d="M140 98a21 21 0 0 1 -2 -42a29 29 0 0 1 56 -5a24 24 0 0 1 2 47Z" />
            <path d="M168 88V68M159 76L168 67L177 76" />
        </g>

        <!-- A new module, made to fit the empty space in a platform -->
        <g v-else-if="name === 'module'">
            <rect x="16" y="66" width="260" height="178" rx="14" />
            <path d="M16 94H276M32 80h.01M44 80h.01M56 80h.01M84 94V244" />
            <path d="M32 114H66M32 132H58M32 150H66M32 168H54" />
            <rect x="100" y="110" width="68" height="52" rx="8" />
            <path d="M112 148V138M126 148V126M140 148V134M154 148V122" />
            <rect x="100" y="176" width="160" height="52" rx="8" />
            <path d="M114 194H176M114 210H220" />
            <rect x="182" y="110" width="78" height="52" rx="8" stroke-dasharray="5 6" />
            <path d="M182 110L232 22M260 162L344 94" stroke-dasharray="3 7" class="opacity-60" />
            <rect x="232" y="16" width="112" height="78" rx="12" class="fill-neutral-900" />
            <rect x="232" y="16" width="112" height="78" rx="12" class="fill-accent/10" />
            <path d="M272 40L256 55L272 70M304 40L320 55L304 70M294 34L282 76" stroke-width="2.5" />
        </g>

        <!-- A ringed planet with a moon and some stars -->
        <g v-else>
            <circle cx="180" cy="130" r="68" />
            <path d="M118 102Q160 116 232 86M113 140Q176 158 247 122M130 176Q180 184 232 173" class="opacity-50" />
            <!-- The rings pass behind the planet at the top -->
            <g transform="rotate(-18 180 130)">
                <path d="M114 113.500C74 118 46 124 46 132C46 148 106 160 180 160C254 160 314 148 314 132C314 124 286 118 246 113.500" />
                <path d="M112 122C88 125 72 128 72 132C72 142 120 150 180 150C240 150 288 142 288 132C288 128 272 125 248 122" />
            </g>
            <circle cx="304" cy="38" r="13" />
            <path d="M300 33h.01M308 42h.01" />
            <path v-for="star in STARS" :key="star" d="M0 -7Q0 0 7 0Q0 0 0 7Q0 0 -7 0Q0 0 0 -7Z" :transform="star" />
            <path d="M96 30h.01M30 96h.01M140 18h.01M340 110h.01M262 236h.01M36 214h.01M330 200h.01" stroke-width="2.5" />
        </g>
    </svg>
</template>

<script setup lang="ts">
import type { AboutMotif } from '~/types/about';

defineProps<{ name: AboutMotif }>();

const STARS = ['translate(58 48)', 'translate(232 22) scale(.7)', 'translate(92 232) scale(.8)', 'translate(322 236)'];
</script>
