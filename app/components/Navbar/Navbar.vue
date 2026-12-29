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

            <ul ref="list" class="relative flex items-center gap-1">
                <!-- Slides to the current page's link -->
                <li
                    v-if="indicator"
                    role="presentation"
                    class="pointer-events-none absolute inset-y-0 left-0 rounded-full bg-accent/10 duration-300 ease-out motion-safe:transition-[translate,width]"
                    :style="indicator"
                />

                <li v-for="(item, index) in NAV_ITEMS" :key="item.to" ref="items" class="relative">
                    <NuxtLink
                        :to="item.to"
                        :class="[
                            LINK,
                            'px-4',
                            index === activeIndex ? 'text-accent' : 'text-white/70 hover:text-white',
                            // Until the indicator is measured (server-rendered page)
                            index === activeIndex && !indicator && 'bg-accent/10',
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
const LINK = 'flex h-11 items-center rounded-full transition-[color] duration-300 focus-visible:outline-2 focus-visible:outline-accent';

const list = useTemplateRef<HTMLElement>('list');
const items = useTemplateRef<HTMLElement[]>('items');
const indicator = ref<{ translate: string, width: string }>();

// Not aria-current: NuxtLink updates it later, and the indicator would lag behind.
const router = useRouter();
// The page being opened: on a slow connection the menu answers the tap before the page is ready.
const nextPath = ref<string>();
const activeIndex = computed(() => {
    // The address may end in a slash (/about/).
    const path = (nextPath.value ?? router.currentRoute.value.path).replace(/(.)\/$/, '$1');
    return NAV_ITEMS.findIndex(({ to }) => to === path);
});

function placeIndicator() {
    const link = items.value?.[activeIndex.value];
    indicator.value = link
        ? { translate: `${link.offsetLeft}px 0`, width: `${link.offsetWidth}px` }
        : undefined;
}

watch(activeIndex, placeIndicator);

// Sizes change when the web font loads.
let observer: ResizeObserver | undefined;
const stopListening: (() => void)[] = [];
onMounted(() => {
    stopListening.push(
        router.beforeEach((to) => { nextPath.value = to.path; }),
        router.afterEach(() => { nextPath.value = undefined; }),
        router.onError(() => { nextPath.value = undefined; }),
    );
    placeIndicator();
    observer = new ResizeObserver(placeIndicator);
    if (list.value) observer.observe(list.value);
});
onBeforeUnmount(() => {
    observer?.disconnect();
    stopListening.forEach(stop => stop());
});
</script>
