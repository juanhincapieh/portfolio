<template>
    <!-- Decorative drawing of a technology's logo: outline and soft fill in its brand colors, sized by `size-*`. -->
    <svg
        aria-hidden="true"
        :viewBox="logo.viewBox"
        stroke-width="1.25"
        stroke-linejoin="round"
        stroke-linecap="round"
        class="overflow-visible"
    >
        <path v-if="logo.fill" :d="logo.fill" :fill="color" fill-opacity="0.18" />
        <path
            v-for="(path, index) in logo.paths"
            :key="index"
            :d="path"
            :stroke="logo.solid ? 'none' : logo.colors?.[index] ?? color"
            :fill="logo.fill ? 'none' : logo.colors?.[index] ?? color"
            :fill-opacity="logo.solid ? 0.85 : 0.18"
            vector-effect="non-scaling-stroke"
        />
    </svg>
</template>

<script setup lang="ts">
import { TECH_LOGOS, type TechLogoName, type TechLogoShape } from '~/data/techLogos';

const props = defineProps<{ name: TechLogoName }>();

const logo = computed<TechLogoShape>(() => TECH_LOGOS[props.name]);
const color = computed(() => getSkill(props.name).color ?? 'currentColor');
</script>
