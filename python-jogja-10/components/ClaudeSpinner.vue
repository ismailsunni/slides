<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

const words = ['Bamboozling', 'Combobulating', 'Discombobulating', 'Flibbertigibbeting', 'Spelunking', 'Noodling', 'Schlepping', 'Clauding']
const glyphs = ['·', '✢', '✳', '✶', '✻', '✽']
const i = ref(0)
const g = ref(0)
let timers: ReturnType<typeof setInterval>[] = []

onMounted(() => {
  timers = [
    setInterval(() => (i.value = (i.value + 1) % words.length), 1200),
    setInterval(() => (g.value = (g.value + 1) % glyphs.length), 150),
  ]
})
onUnmounted(() => timers.forEach(clearInterval))
</script>

<template>
  <div class="font-mono text-2xl bg-[#1d1d1b] text-[#d97757] rounded-lg px-6 py-3 shadow-lg w-[34rem]">
    {{ glyphs[g] }} {{ words[i] }}… <span class="text-base text-gray-400">(esc to interrupt)</span>
  </div>
</template>
