<template>
    <!-- Row of logos; each one's name shows on hover and is read by screen readers. -->
    <ul class="flex flex-wrap items-center gap-2.5 sm:gap-4" aria-label="Technologies">
        <li v-for="name in names" :key="name" :title="name">
            <TechLogo :name="name" class="size-6 opacity-75 sm:size-10" />
            <span class="sr-only">{{ name }}</span>
        </li>
    </ul>
</template>

<script setup lang="ts">
import TechLogo from './TechLogo.vue';

import type { TechLogoName } from '~/data/techLogos';

defineProps<{ names: TechLogoName[] }>();
</script>
