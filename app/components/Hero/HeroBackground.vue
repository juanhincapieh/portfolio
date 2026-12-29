<template>
    <!--
        Decorative, full viewport width behind the Hero.
        The parent needs `relative isolate` so -z-10 stays above the page background.
        The mask fades the sky out before the Experience slide.
    -->
    <div
        aria-hidden="true"
        class="pointer-events-none absolute inset-y-0 left-1/2 -z-10 w-screen -translate-x-1/2 overflow-hidden mask-b-from-85%"
    >
        <!-- A faint Milky Way -->
        <div class="absolute top-1/2 left-1/2 h-3/5 w-[140%] -translate-1/2 -rotate-24 bg-radial-[closest-side] from-[#4b3a78]/35 to-transparent" />
        <HeroSky class="absolute inset-0" />
    </div>
</template>
