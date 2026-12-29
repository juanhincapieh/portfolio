<template>
    <section class="motion-safe:animate-fade-up" aria-labelledby="about-intro-title">
        <!-- The laptop stands on the top edge of the photo -->
        <div class="flex flex-col sm:flex-row sm:items-end sm:justify-between sm:gap-8">
            <h1 id="about-intro-title" class="text-4xl leading-[1.05] font-black tracking-tight text-white sm:pb-14 sm:text-6xl lg:text-7xl xl:text-8xl">
                <span v-for="line in ABOUT_INTRO.headline" :key="line" class="block last:text-accent">{{ `${line} ` }}</span>
            </h1>
            <AboutLaptop class="mt-2 mr-4 w-48 shrink-0 self-end text-accent sm:mt-0 sm:w-60 lg:mr-8 lg:w-80" />
        </div>

        <AboutPhoto v-bind="ABOUT_INTRO.photo" />

        <div class="mt-10 flex flex-col gap-6 text-2xl leading-snug font-semibold text-pretty lg:text-wrap text-white/55 sm:text-3xl lg:mt-16 lg:gap-8 lg:text-4xl">
            <p v-for="(paragraph, index) in ABOUT_INTRO.paragraphs" :key="index">
                <span v-for="{ text, highlight } in paragraph" :key="text" :class="{ 'text-white': highlight }">{{ text }}</span>
            </p>
        </div>
    </section>
</template>

<script setup lang="ts">
import { ABOUT_INTRO } from '~/data/about';
</script>
