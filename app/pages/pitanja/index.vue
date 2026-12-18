<script setup lang="ts">
import { faqSlug, faqUi } from '~/faq/pages'
import type { GuideLocale } from '~/guide/registry'

defineI18nRoute({
  locales: ['bs', 'en', 'de', 'tr', 'id', 'fr', 'ms', 'ar', 'ur', 'ru'],
  paths: { bs: '/pitanja', en: '/faq', de: '/fragen', tr: '/sorular', id: '/pertanyaan', fr: '/questions', ms: '/soalan', ar: '/asila', ur: '/sawalat', ru: '/voprosy' },
})

const { locale } = useI18n()
const localePath = useLocalePath()
const { siteUrl, ogImage } = useRuntimeConfig().public
const c = useCopy()
const lang = locale.value as GuideLocale
const ui = faqUi[lang]
const items = computed(() => c.value.faq.items.map((x) => ({ ...x, slug: faqSlug(x.q) })))
const url = `${siteUrl}${localePath({ name: 'pitanja' }, lang)}`

useSeoMeta({
  title: () => `${ui.title} | Niyyah`,
  description: () => ui.lead,
  ogTitle: () => ui.title,
  ogDescription: () => ui.lead,
  ogUrl: url,
  ogImage: `${siteUrl}${ogImage}`,
})

useHead(() => ({
  script: [{
    key: 'ld-json',
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: lang,
      mainEntity: items.value.map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } })),
    }),
  }],
}))
</script>

<template>
  <div>
    <SiteHeader />
    <main id="sadrzaj" class="fq">
      <div class="wrap">
        <nav class="crumbs" aria-label="Breadcrumb">
          <NuxtLink :to="localePath('/', lang)">{{ ui.home }}</NuxtLink>
        </nav>
        <header class="fq__head">
          <h1 class="h2">{{ ui.title }}</h1>
          <p class="lead">{{ ui.lead }}</p>
        </header>
        <ol class="fq__list">
          <li v-for="x in items" :key="x.slug">
            <NuxtLink :to="localePath({ name: 'pitanja-slug', params: { slug: x.slug } }, lang)" class="card">
              <h2 class="h3">{{ x.q }}</h2>
            </NuxtLink>
          </li>
        </ol>
      </div>
      <FinalCta />
    </main>
    <SiteFooter />
  </div>
</template>

<style scoped>
.fq { padding-top: calc(var(--hdr-h) + 2.5rem); background: var(--paper); }
.crumbs { font-size: 0.9rem; margin-bottom: 1.5rem; }
.crumbs a { color: inherit; }
.fq__head { max-width: 46rem; margin-bottom: 2rem; }
.fq__head .lead { margin-top: 0.75rem; }
.fq__list { display: grid; gap: 0.75rem; padding: 0 0 4rem; margin: 0; list-style: none; max-width: 46rem; }
.fq__list .card { display: block; padding: 1.1rem 1.3rem; border: 1px solid var(--line); border-radius: 16px; color: inherit; text-decoration: none; }
.fq__list .card:hover { border-color: var(--gold); }
</style>
