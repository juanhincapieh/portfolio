<template>
    <!-- Steps joined by a line: down the side on phones, across the card on computers. -->
    <div class="flex flex-col gap-8">
        <ol class="flex flex-col lg:flex-row">
            <li v-for="(step, index) in steps" :key="step.title" class="relative flex gap-4 pb-8 last:pb-0 lg:flex-1 lg:flex-col lg:pr-6 lg:pb-0">
                <span
                    v-if="index < steps.length - 1"
                    aria-hidden="true"
                    class="absolute border-dashed border-accent/40 max-lg:top-12 max-lg:bottom-0 max-lg:left-6 max-lg:border-l lg:top-6 lg:right-0 lg:left-12 lg:border-t"
                />
                <span class="grid size-12 shrink-0 place-items-center rounded-2xl border border-accent/40 bg-accent/10 text-accent">
                    <component :is="ICONS[step.icon]" class="size-5" stroke-width="1.5" aria-hidden="true" />
                </span>
                <div class="flex flex-col gap-1">
                    <h3 class="font-bold text-white">{{ step.title }}</h3>
                    <p class="leading-snug text-pretty text-white/70">{{ step.text }}</p>
                </div>
            </li>
        </ol>
        <p class="flex items-start gap-3 text-white/70">
            <Undo2 class="mt-0.5 size-5 shrink-0 text-accent" stroke-width="1.5" aria-hidden="true" />
            {{ reply }}
        </p>
    </div>
</template>

<script setup lang="ts">
import type { Component } from 'vue';

// Icons
import { Headset, Layers, MessageCircle, Server, Undo2, Webhook } from '@lucide/vue';

import type { AboutFlow, AboutFlowIcon } from '~/types/about';

defineProps<AboutFlow>();

const ICONS: Record<AboutFlowIcon, Component> = {
    message: MessageCircle,
    webhook: Webhook,
    queue: Layers,
    server: Server,
    agent: Headset,
};
</script>
