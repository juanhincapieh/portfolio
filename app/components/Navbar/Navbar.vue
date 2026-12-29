<template>
    <!--
        One floating pill with every link in view, on phones and computers alike: no menu to
        open, so it works before (or without) JavaScript. It stays off the screen edges
        because of iOS Safari (docs/adr/0001).
    -->
    <header
        class="fixed top-[max(0.75rem,env(safe-area-inset-top))] left-1/2 z-50 w-max max-w-[calc(100vw-1.5rem)] -translate-x-1/2 lg:top-5"
    >
        <nav
            aria-label="Main"
            class="flex items-center gap-1 rounded-full border border-white/10 bg-neutral-900 p-1.5 text-sm"
        >
            <!-- On phones, Home already does this -->
            <NuxtLink to="/" class="px-4 text-base font-semibold text-white max-md:hidden">juanhincapieh</NuxtLink>

            <ul class="flex items-center gap-1">
                <li v-for="item in NAV_ITEMS" :key="item.to">
                    <NuxtLink
                        :to="item.to"
                        :class="[
                            LINK,
                            'px-4 aria-[current=page]:bg-accent/10 aria-[current=page]:text-accent',
                            'not-aria-[current=page]:text-white/70 not-aria-[current=page]:hover:text-white',
                        ]"
                    >
                        {{ item.label }}
                    </NuxtLink>
                </li>
            </ul>

            <span class="h-5 w-px bg-white/10" aria-hidden="true" />

            <!-- A static file, not a route -->
            <a
                :href="PROFILE.cvUrl"
                target="_blank"
                rel="noopener"
                aria-label="View resume"
                :class="[LINK, 'min-w-11 justify-center gap-2 px-3 text-white/70 hover:text-white md:px-4']"
            >
                <span class="max-md:hidden">Resume</span>
                <FileUser class="size-4.5" aria-hidden="true" />
            </a>
        </nav>
    </header>
</template>

<script setup lang="ts">
import { NAV_ITEMS } from '~/data/navigation';
import { PROFILE } from '~/data/profile';

// Icons
import { FileUser } from '@lucide/vue';

// 44px tall: comfortable to tap.
const LINK = 'flex h-11 items-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-accent';
</script>
