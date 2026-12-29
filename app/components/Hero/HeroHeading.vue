<template>
    <div class="flex flex-col gap-5">
        <h1 class="text-6xl leading-[0.95] font-black tracking-tighter text-white sm:text-8xl xl:text-9xl">
            <!-- One word per line, to go larger. The space keeps them as two words for search engines and screen readers. -->
            <span v-for="word in name.split(' ')" :key="word" class="block">{{ `${word} ` }}</span>
        </h1>
        <p class="text-2xl font-semibold text-accent sm:text-3xl">{{ role }}</p>
    </div>
</template>

<script setup lang="ts">
defineProps<{
    name: string
    role: string
}>();
</script>
