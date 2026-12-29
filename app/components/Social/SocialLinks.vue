<template>
    <ul class="flex items-center gap-1">
        <li v-for="social in socials" :key="social.platform">
            <a
                :href="social.url"
                :aria-label="social.label"
                target="_blank"
                rel="noopener noreferrer"
                class="grid size-11 place-items-center rounded-full text-white/60 transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
                <BrandIcon :name="social.platform" class="size-5" />
            </a>
        </li>
    </ul>
</template>

<script setup lang="ts">
// UIKit
import { BrandIcon } from '~/components/UIKit/BrandIcon';

import type { Social } from '~/types/profile';

defineProps<{
    socials: Social[]
}>();
</script>
