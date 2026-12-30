<script setup lang="ts">
import { ramadanUi, type RamadanLocale } from '~/ramadan/registry'

// Veza kalendara s onim što Niyyah jeste: jedna rečenica i put u vodič.
const props = defineProps<{ lang: RamadanLocale }>()
const ui = ramadanUi[props.lang]
const localePath = useLocalePath()
</script>

<template>
  <aside class="rg">
    <h2 class="h3">{{ ui.marryTitle }}</h2>
    <p>{{ ui.marry }}</p>
    <NuxtLink :to="localePath('/vodic', lang)" class="link-arrow">{{ ui.marryLink }} <Icon name="arrow" :size="16" /></NuxtLink>
  </aside>
</template>

<style scoped>
.rg { max-width: 46rem; margin: 3rem 0; padding: 1.5rem; border-radius: var(--radius); background: var(--paper-2); }
.rg p { margin: 0.75rem 0 1rem; color: var(--ink-2); line-height: 1.7; }
</style>
