<template>
    <!-- Moved up by the size of its corners, so what is above shows behind them -->
    <footer class="full-bleed relative isolate -mt-8 overflow-hidden rounded-t-4xl border-t border-white/10 bg-neutral-950">
        <div class="mx-auto flex max-w-7xl flex-col items-center page-gutter pt-20 text-center sm:pt-28">
            <h2 class="text-4xl font-extrabold text-balance text-white sm:text-5xl">{{ FOOTER.title }}</h2>
            <p class="mt-4 text-lg text-pretty text-white/70">{{ FOOTER.text }}</p>
            <div class="mt-8 flex flex-col gap-3 font-mono sm:flex-row">
                <Button
                    v-if="linkedin"
                    :to="linkedin.url"
                    target="_blank"
                    rel="noopener noreferrer"
                    size="lg"
                    variant="accent"
                    :icon="ArrowUpRight"
                >
                    {{ FOOTER.action }}
                </Button>
                <Button :to="`mailto:${FOOTER.email}`" size="lg" variant="ghost" :icon="Mail">
                    {{ FOOTER.email }}
                </Button>
            </div>
        </div>

        <!-- The last row sits on a planet, with light along its horizon -->
        <div class="relative mt-20 sm:mt-24">
            <div aria-hidden="true" class="absolute top-0 left-1/2 -z-10 aspect-square w-[max(400vw,110rem)] -translate-x-1/2 rounded-full border-t border-accent/60 bg-neutral-950 shadow-[0_-12px_70px_-8px] shadow-accent/35" />
            <div class="mx-auto flex max-w-7xl flex-col items-center gap-4 page-gutter pt-14 pb-10 text-sm text-white/60 sm:flex-row sm:justify-between sm:pt-28">
                <p>© {{ PROFILE.name }} · {{ FOOTER.location }}</p>
                <SocialLinks :socials="PROFILE.socials" class="sm:-mr-3" />
            </div>
        </div>
    </footer>
</template>

<script setup lang="ts">
// Icons
import { ArrowUpRight, Mail } from '@lucide/vue';

// UIKit
import { Button } from '~/components/UIKit/Button';

import { FOOTER } from '~/data/footer';
import { PROFILE } from '~/data/profile';

const linkedin = PROFILE.socials.find(({ platform }) => platform === 'linkedin');
</script>
