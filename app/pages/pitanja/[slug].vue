<script setup lang="ts">
import { faqSlug, faqSlugs, faqUi } from '~/faq/pages'
import { guideLocales, type GuideLocale } from '~/guide/registry'

defineI18nRoute({
  locales: ['bs', 'en', 'de', 'tr', 'id', 'fr', 'ms', 'ar', 'ur', 'ru'],
  paths: { bs: '/pitanja/[slug]', en: '/faq/[slug]', de: '/fragen/[slug]', tr: '/sorular/[slug]', id: '/pertanyaan/[slug]', fr: '/questions/[slug]', ms: '/soalan/[slug]', ar: '/asila/[slug]', ur: '/sawalat/[slug]', ru: '/voprosy/[slug]' },
})

const route = useRoute()
const { locale } = useI18n()
const localePath = useLocalePath()
const { siteUrl, ogImage } = useRuntimeConfig().public
const c = useCopy()
// Jezik i pitanje se uzmu jednom, pri otvaranju (vidi vodic/[slug].vue).
const lang = locale.value as GuideLocale
const slug = String(route.params.slug)
const ui = faqUi[lang]
const all = c.value.faq.items.map((x) => ({ ...x, slug: faqSlug(x.q) }))
const item = all.find((x) => x.slug === slug)
if (!item) {
  throw createError({ statusCode: 404, statusMessage: 'Not found', fatal: true })
}
const others = all.filter((x) => x.slug !== slug)

// Isto pitanje na drugom jeziku (faqSlugs, isti redoslijed na svakom). Kad se
// spisak i tekst raziđu, build pada umjesto da objavi veze u prazno.
const index = all.indexOf(item)
if (all.length !== faqSlugs[lang].length || faqSlugs[lang][index] !== slug) {
  throw createError({ statusCode: 500, statusMessage: `faqSlugs ne odgovara tekstu: ${lang}/${slug}`, fatal: true })
}
const setI18nParams = useSetI18nParams()
setI18nParams(Object.fromEntries(guideLocales.map((l) => [l, { slug: faqSlugs[l][index] ?? '' }])))

const url = `${siteUrl}${localePath({ name: 'pitanja-slug', params: { slug } }, lang)}`
const listUrl = `${siteUrl}${localePath({ name: 'pitanja' }, lang)}`
const homeUrl = `${siteUrl}${localePath('/', lang) === '/' ? '' : localePath('/', lang)}`
const description = item.a.length > 158 ? `${item.a.slice(0, 155).replace(/\s+\S*$/, '')}…` : item.a

useSeoMeta({
  title: () => `${item.q} | Niyyah`,
  description: () => description,
  ogTitle: () => item.q,
  ogDescription: () => description,
  ogUrl: url,
  ogImage: `${siteUrl}${ogImage}`,
})

// x-default na engleski, istim ključem kao i18n (vidi vodic/[slug].vue).
const englishUrl = `${siteUrl}${localePath({ name: 'pitanja-slug', params: { slug: faqSlugs.en[index]! } }, 'en')}`

useHead(() => ({
  link: [{ key: 'i18n-xd', rel: 'alternate', hreflang: 'x-default', href: englishUrl }],
  script: [{
    key: 'ld-json',
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'FAQPage', inLanguage: lang, mainEntity: [{ '@type': 'Question', name: item.q, acceptedAnswer: { '@type': 'Answer', text: item.a } }] },
        { '@type': 'BreadcrumbList', itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Niyyah', item: homeUrl },
          { '@type': 'ListItem', position: 2, name: ui.title, item: listUrl },
          { '@type': 'ListItem', position: 3, name: item.q, item: url },
        ] },
      ],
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
          <span aria-hidden="true"> / </span>
          <NuxtLink :to="localePath({ name: 'pitanja' }, lang)">{{ ui.all }}</NuxtLink>
        </nav>
        <article class="fq__art">
          <h1 class="h2">{{ item.q }}</h1>
          <p class="fq__a">{{ item.a }}</p>
        </article>
        <nav class="fq__more" :aria-label="ui.more">
          <h2 class="h3">{{ ui.more }}</h2>
          <ul>
            <li v-for="x in others" :key="x.slug">
              <NuxtLink :to="localePath({ name: 'pitanja-slug', params: { slug: x.slug } }, lang)">{{ x.q }}</NuxtLink>
            </li>
          </ul>
        </nav>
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
.fq__art { max-width: 46rem; }
.fq__a { margin-top: 1.25rem; font-size: 1.1rem; line-height: 1.7; }
.fq__more { max-width: 46rem; margin: 3rem 0 4rem; }
.fq__more ul { margin: 1rem 0 0; padding: 0; list-style: none; }
.fq__more li { border-bottom: 1px solid var(--line); }
.fq__more a { display: block; padding: 0.8rem 0; color: inherit; text-decoration: none; font-weight: 500; }
.fq__more a:hover { color: var(--gold); }
</style>
