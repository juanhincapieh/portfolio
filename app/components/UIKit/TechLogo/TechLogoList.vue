<template>
    <!-- Row of logos. Each one's name shows on hover, on tap, or with the keyboard. -->
    <ul ref="list" class="flex flex-wrap items-center gap-2.5 sm:gap-4" aria-label="Technologies">
        <li v-for="name in names" :key="name" class="flex">
            <!-- after: a larger area to tap, up to the next logo -->
            <button
                type="button"
                :aria-label="name"
                class="group relative cursor-default rounded-sm after:absolute after:-inset-x-1.25 after:-inset-y-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                @pointerenter="onHover($event, name)"
                @pointerleave="onHover($event)"
                @pointerup="onTap($event, name)"
            >
                <TechLogo
                    :name="name"
                    class="size-6 transition-opacity duration-200 group-focus-visible:opacity-100 sm:size-10"
                    :class="name === active ? 'opacity-100' : 'opacity-75'"
                />
                <span
                    aria-hidden="true"
                    class="pointer-events-none absolute bottom-full left-1/2 z-10 mb-1 -translate-x-1/2 rounded-md border border-white/15 bg-neutral-800 px-2 py-0.5 text-xs whitespace-nowrap text-white transition-opacity duration-200 group-focus-visible:opacity-100"
                    :class="name === active ? 'opacity-100' : 'opacity-0'"
                >
                    {{ name }}
                </span>
            </button>
        </li>
    </ul>
</template>

<script setup lang="ts">
import TechLogo from './TechLogo.vue';

import type { TechLogoName } from '~/data/techLogos';

defineProps<{ names: TechLogoName[] }>();

const list = useTemplateRef<HTMLElement>('list');
const active = ref<TechLogoName>();

function onHover(event: PointerEvent, name?: TechLogoName) {
    if (event.pointerType === 'mouse') active.value = name;
}

// Not :focus: Safari on iPhone does not focus a button when it is tapped.
function onTap(event: PointerEvent, name: TechLogoName) {
    if (event.pointerType !== 'mouse') active.value = active.value === name ? undefined : name;
}

function closeOutside(event: PointerEvent) {
    if (!list.value?.contains(event.target as Node)) active.value = undefined;
}

onMounted(() => document.addEventListener('pointerdown', closeOutside));
onBeforeUnmount(() => document.removeEventListener('pointerdown', closeOutside));
</script>
