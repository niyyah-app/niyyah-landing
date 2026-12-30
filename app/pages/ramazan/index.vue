<script setup lang="ts">
import { ramadanH1 } from '~/ramadan/nav'
import { ramadanCities, ramadanUi, type RamadanLocale } from '~/ramadan/registry'

defineI18nRoute({
  locales: ['bs', 'en', 'de', 'tr', 'id', 'ms', 'ar'],
  paths: { bs: '/ramazan', en: '/ramadan', de: '/ramadan', tr: '/ramazan', id: '/jadwal-imsakiyah', ms: '/waktu-berbuka-puasa', ar: '/ramadan' },
})

const { locale } = useI18n()
const localePath = useLocalePath()
const { siteUrl, ogImage } = useRuntimeConfig().public
// Jezik se uzme jednom, pri otvaranju (vidi vodic/[slug].vue).
const lang = locale.value as RamadanLocale
const ui = ramadanUi[lang]
const list = ramadanCities(lang)
const url = `${siteUrl}${localePath({ name: 'ramazan' }, lang)}`

useSeoMeta({
  title: () => `${ui.indexTitle} | Niyyah`,
  description: () => ui.indexDescription,
  ogTitle: () => ui.indexTitle,
  ogDescription: () => ui.indexDescription,
  ogUrl: url,
  ogImage: `${siteUrl}${ogImage}`,
})
</script>

<template>
  <div>
    <SiteHeader />
    <main id="sadrzaj" class="rm">
      <div class="wrap">
        <nav class="crumbs" aria-label="Breadcrumb">
          <NuxtLink :to="localePath('/', lang)">{{ ui.home }}</NuxtLink>
        </nav>
        <h1 class="h2">{{ ramadanH1[lang] }}</h1>
        <p class="lead rm__lead">{{ ui.indexLead }}</p>
        <ul class="rm__cities">
          <li v-for="c in list" :key="c.id">
            <NuxtLink :to="localePath({ name: 'ramazan-grad', params: { grad: c.slug } }, lang)">{{ c.name }}</NuxtLink>
          </li>
        </ul>
        <p class="rm__note">{{ ui.moon }}</p>
        <RamadanGuideLink :lang="lang" />
      </div>
      <FinalCta />
    </main>
    <SiteFooter />
  </div>
</template>

<style scoped>
.rm { padding-top: calc(var(--hdr-h) + 2.5rem); background: var(--paper); }
.crumbs { font-size: var(--fs-small); margin-bottom: 1.5rem; }
.crumbs a { color: var(--ink-2); }
.rm__lead { max-width: 46rem; margin-top: 1.25rem; color: var(--ink-2); }
.rm__cities { display: grid; grid-template-columns: repeat(auto-fill, minmax(11rem, 1fr)); gap: 0.75rem; margin: 2.5rem 0 0; padding: 0; list-style: none; }
.rm__cities a { display: block; padding: 1rem 1.2rem; border: 1px solid var(--line); border-radius: var(--radius); color: var(--ink); text-decoration: none; font-weight: 500; }
.rm__cities a:hover { color: var(--gold-deep); }
.rm__note { max-width: 46rem; margin-top: 2rem; font-size: var(--fs-small); color: var(--ink-2); }
</style>
