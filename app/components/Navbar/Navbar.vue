<template>
    <header>
        <!-- Soft blur behind the bar, so content scrolling under it stays readable -->
        <div
            class="pointer-events-none fixed inset-x-0 top-0 z-30 h-32 bg-neutral-950/80 mask-b-from-70% backdrop-blur-md pointer-coarse:hidden"
            aria-hidden="true"
        />

        <!--
            Mouse: full-width bar; in a narrow window the open menu fills the screen.
            Touch: a pill held off the edges that grows into a card. Nothing fixed may
            touch the top or bottom edge, or iOS Safari paints a band there (docs/adr/0001).
        -->
        <nav
            ref="nav"
            aria-label="Main"
            :class="[
                'fixed inset-x-0 top-0 z-50',
                'pointer-coarse:inset-x-auto pointer-coarse:top-[max(0.75rem,env(safe-area-inset-top))] pointer-coarse:left-1/2 pointer-coarse:-translate-x-1/2',
                'pointer-coarse:max-h-[calc(100svh-2rem)] pointer-coarse:max-w-[calc(100vw-1.5rem)] pointer-coarse:overflow-y-auto',
                'pointer-coarse:rounded-3xl pointer-coarse:border pointer-coarse:border-white/10 pointer-coarse:bg-neutral-900',
                open
                    ? 'max-lg:not-pointer-coarse:bottom-0 max-lg:not-pointer-coarse:bg-neutral-950 pointer-coarse:w-md'
                    : 'pointer-coarse:w-max',
            ]"
            @keydown.esc="open = false"
        >
            <div class="mx-auto mt-6 max-w-7xl px-6 md:px-12 pointer-coarse:mt-0 pointer-coarse:px-5">
                <div class="relative flex flex-wrap items-center justify-between gap-6 py-3 lg:gap-0 lg:py-4 lg:pointer-coarse:gap-12 lg:pointer-coarse:py-2">
                    <div class="flex w-full items-center justify-between gap-8 lg:w-auto">
                        <NuxtLink to="/" class="text-xl font-semibold text-white">juanhincapieh</NuxtLink>
                        <NavbarToggle v-model:open="open" aria-controls="mobile-menu" class="lg:hidden" />
                    </div>

                    <!-- Desktop: centered links + CV button -->
                    <NavbarLinks :items="NAV_ITEMS" class="absolute inset-0 m-auto size-fit max-lg:hidden pointer-coarse:static pointer-coarse:m-0" />
                    <NavbarCvButton :href="PROFILE.cvUrl" class="max-lg:hidden" />

                    <!-- Mobile: big links + CV button -->
                    <NavbarMobileMenu
                        v-show="open"
                        id="mobile-menu"
                        :items="NAV_ITEMS"
                        :cv-url="PROFILE.cvUrl"
                        class="w-full lg:hidden"
                    />
                </div>
            </div>
        </nav>
    </header>
</template>

<script setup lang="ts">
import { NAV_ITEMS } from '~/data/navigation';
import { PROFILE } from '~/data/profile';

const open = ref(false);
const nav = useTemplateRef<HTMLElement>('nav');

const route = useRoute();
const isDesktop = useMediaQuery('(min-width: 64rem)'); // Tailwind `lg`

// The page behind the open menu shouldn't scroll.
useScrollLock(open);

// Close after navigating, or when the window grows past the mobile layout.
watch(() => route.fullPath, () => {
    open.value = false;
});
// On touch the menu is a card, so a tap outside closes it.
function closeFromOutside(event: PointerEvent) {
    if (!nav.value?.contains(event.target as Node)) open.value = false;
}
onMounted(() => document.addEventListener('pointerdown', closeFromOutside));
onBeforeUnmount(() => document.removeEventListener('pointerdown', closeFromOutside));

watch(isDesktop, (desktop) => {
    if (desktop) open.value = false;
});
</script>
