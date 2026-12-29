<template>
    <section class="grid items-center gap-12 lg:grid-cols-2 lg:gap-16 motion-safe:animate-fade-up">
        <div class="flex flex-col items-center gap-6 text-center lg:items-start lg:text-left">
            <HeroHeading :name="PROFILE.name" :role="PROFILE.role" />

            <p class="max-w-md text-pretty text-lg leading-relaxed text-muted sm:text-xl">
                {{ PROFILE.tagline }}
            </p>

            <HeroActions :socials="PROFILE.socials" class="mt-4" />
        </div>

        <HeroPortrait v-bind="PROFILE.portrait" class="order-first lg:order-last" />
    </section>
</template>

<script setup lang="ts">
import { PROFILE } from '~/data/profile';
</script>
