<template>
    <section class="flex flex-col gap-10" aria-labelledby="home-experience-title">
        <header class="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div class="flex flex-col gap-3">
                <h2 id="home-experience-title" class="text-4xl font-extrabold text-white sm:text-5xl">
                    {{ HOME_EXPERIENCE.title }}
                </h2>
                <p class="text-lg text-muted">
                    {{ HOME_EXPERIENCE.intro }}
                </p>
            </div>

            <Button
                :to="HOME_EXPERIENCE.link.to"
                size="lg"
                variant="ghost"
                :icon="ArrowRight"
                class="shrink-0 self-start font-mono sm:self-auto hover:[&_svg]:translate-x-0.5"
            >
                {{ HOME_EXPERIENCE.link.label }}
            </Button>
        </header>

        <ol class="flex flex-col gap-6">
            <HomeExperienceCompany
                v-for="experience in EXPERIENCE"
                :key="experience.company"
                v-bind="experience"
            />
        </ol>
    </section>
</template>

<script setup lang="ts">
import { ArrowRight } from '@lucide/vue';

// UIKit
import { Button } from '~/components/UIKit/Button';

import { EXPERIENCE } from '~/data/experience';
import { HOME_EXPERIENCE } from '~/data/home';
</script>
