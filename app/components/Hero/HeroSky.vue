<template>
    <!-- Decorative night sky: stars that twinkle softly. With reduced motion it is a still picture. -->
    <canvas ref="canvas" aria-hidden="true" class="size-full" />
</template>

<script setup lang="ts">
interface Star { x: number, y: number, radius: number, alpha: number, color: string, speed: number, phase: number }

// Mostly white, with some lavender (the accent), blue and warm ones.
const COLORS = ['#ffffff', '#ffffff', '#ffffff', '#c8abff', '#a9c7ff', '#ffdcb0'];
const AREA_PER_STAR = 7000;
const FADE_IN_MS = 1500;

const canvas = useTemplateRef<HTMLCanvasElement>('canvas');
const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');

let ctx: CanvasRenderingContext2D | null = null;
let width = 0;
let height = 0;
let stars: Star[] = [];
let begin = 0;
let frame = 0;

const random = (min: number, max: number) => min + Math.random() * (max - min);

function createStars() {
    stars = Array.from({ length: Math.round((width * height) / AREA_PER_STAR) }, () => {
        const depth = Math.random() ** 2; // Few near, many far
        return {
            x: Math.random() * width,
            y: Math.random() * height,
            radius: 0.45 + depth * 0.95,
            alpha: random(0.25, 0.55) + depth * 0.35,
            color: COLORS[Math.floor(Math.random() * COLORS.length)]!,
            speed: random(0.3, 0.9),
            phase: random(0, Math.PI * 2),
        };
    });
}

function dot(x: number, y: number, radius: number) {
    ctx!.beginPath();
    ctx!.arc(x, y, radius, 0, Math.PI * 2);
    ctx!.fill();
}

function drawStars(time: number, visible: number, still: boolean) {
    for (const { x, y, radius, alpha, color, speed, phase } of stars) {
        const twinkle = still ? 1 : 0.8 + 0.2 * Math.sin((time / 1000) * speed + phase);
        ctx!.fillStyle = color;
        ctx!.globalAlpha = alpha * twinkle * visible;
        dot(x, y, radius);
    }
}

function draw(time: number) {
    if (!ctx) return;
    const still = prefersReducedMotion.value;
    const visible = still ? 1 : Math.min((time - begin) / FADE_IN_MS, 1);

    ctx.globalAlpha = 1;
    ctx.clearRect(0, 0, width, height);
    drawStars(time, visible, still);
}

function loop(time: number) {
    draw(time);
    frame = requestAnimationFrame(loop);
}

function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
}

let onScreen = false;
function update() {
    stop();
    if (!onScreen) return;
    if (prefersReducedMotion.value) draw(performance.now());
    else frame = requestAnimationFrame(loop);
}

function resize() {
    const element = canvas.value;
    if (!element || !ctx) return;
    const { clientWidth, clientHeight } = element;
    // Phones change the height as their bars hide: only start over when the width changes.
    const isNew = clientWidth !== width || Math.abs(clientHeight - height) > 150;
    const ratio = Math.min(window.devicePixelRatio, 2);
    width = clientWidth;
    height = clientHeight;
    element.width = width * ratio;
    element.height = height * ratio;
    ctx.scale(ratio, ratio);
    if (isNew) createStars();
    draw(performance.now());
}

let observers: { disconnect: () => void }[] = [];
onMounted(() => {
    const element = canvas.value;
    ctx = element?.getContext('2d') ?? null;
    if (!element || !ctx) return;

    begin = performance.now();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(element);
    // Nothing runs while the Hero is out of view.
    const viewObserver = new IntersectionObserver(([entry]) => {
        onScreen = entry!.isIntersecting;
        update();
    });
    viewObserver.observe(element);
    observers = [resizeObserver, viewObserver];
});
watch(prefersReducedMotion, update);
onBeforeUnmount(() => {
    stop();
    observers.forEach(observer => observer.disconnect());
});
</script>
