<template>
  <footer
    v-if="!['cover', 'section', 'center', 'full'].includes($slidev.nav.currentLayout)"
    class="absolute bottom-3 left-14 right-14 z-10 flex justify-between text-xs text-[#12324f] opacity-60"
  >
    <span>onepieceofdata.com</span>
    <span>{{ $slidev.nav.currentPage }} / {{ $slidev.nav.total }}</span>
  </footer>
</template>
