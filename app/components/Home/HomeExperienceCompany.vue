<template>
    <!-- One company: its name in large type, a drawing, and the roles held there. -->
    <li
        :class="[
            'progress-scope relative isolate grid gap-x-12 gap-y-8 overflow-hidden rounded-3xl border border-white/10 bg-neutral-950 p-6',
            'sm:p-10 lg:min-h-80 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]',
        ]"
    >
        <div class="flex flex-col gap-4">
            <h3 class="text-balance text-4xl font-extrabold tracking-tight text-white sm:text-5xl motion-safe:progress-light">
                {{ company }}
            </h3>
            <p class="font-mono text-sm text-muted">
                {{ startDate }} - {{ endDate }}
            </p>

            <!-- Takes the space left under the name; hidden on small screens, where there is none -->
            <HomeExperienceMotif :name="motif" class="mt-auto hidden w-64 self-end text-accent/45 lg:block xl:w-72" />
        </div>

        <div class="flex flex-col gap-8">
            <ol class="flex grow flex-col gap-10 lg:pt-2">
                <li v-for="role in roles" :key="role.startDate" class="flex flex-col gap-3 motion-safe:reveal-on-scroll">
                    <h4 class="text-xl font-bold text-white sm:text-2xl">
                        {{ role.role }}
                    </h4>
                    <p class="font-mono text-xs text-muted">
                        {{ role.startDate }} - {{ role.endDate }}
                    </p>
                    <p class="max-w-xl text-pretty leading-relaxed text-white/70 sm:text-lg">
                        {{ role.summary }}
                    </p>
                </li>
            </ol>

            <TechLogoList :names="logos" class="lg:self-end" />
        </div>
    </li>
</template>

<script setup lang="ts">
// UIKit
import { TechLogoList } from '~/components/UIKit/TechLogo';

import type { Experience } from '~/types/experience';

const props = defineProps<Experience>();

// Roles go newest first, so the last one is where it started.
const startDate = computed(() => props.roles.at(-1)?.startDate);
const endDate = computed(() => props.roles[0]?.endDate);
</script>
