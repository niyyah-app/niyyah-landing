<script setup lang="ts">
import { ramadanCities, ramadanDate, ramadanDays, ramadanSlugs, ramadanUi, type RamadanLocale } from '~/ramadan/registry'

defineI18nRoute({
  locales: ['bs', 'en', 'de', 'tr', 'id', 'ms', 'ar'],
  paths: { bs: '/ramazan/[grad]', en: '/ramadan/[grad]', de: '/ramadan/[grad]', tr: '/ramazan/[grad]', id: '/jadwal-imsakiyah/[grad]', ms: '/waktu-berbuka-puasa/[grad]', ar: '/ramadan/[grad]' },
})

const route = useRoute()
const { locale } = useI18n()
const localePath = useLocalePath()
const { siteUrl, ogImage } = useRuntimeConfig().public
// Jezik i grad se uzmu jednom, pri otvaranju (vidi vodic/[slug].vue).
const lang = locale.value as RamadanLocale
const ui = ramadanUi[lang]
const all = ramadanCities(lang)
const found = all.find((c) => c.slug === String(route.params.grad))
if (!found) {
  throw createError({ statusCode: 404, statusMessage: 'Not found', fatal: true })
}
const city = found
const days = ramadanDays(city.id)
const first = days[0]!
const last = days[days.length - 1]!
const others = all.filter((c) => c.id !== city.id)
const questions = ui.q(city, first, last)
const source = ui.sources[city.source]
if (!source) {
  throw createError({ statusCode: 500, statusMessage: `Nema izvora vremena: ${lang}/${city.id}`, fatal: true })
}

// Grad koji na nekom jeziku nema stranicu dobija praznu adresu, pa ga hreflang
// izostavi (isto kao članci vodiča).
useSetI18nParams()(Object.fromEntries(Object.entries(ramadanSlugs(city.id)).map(([l, grad]) => [l, { grad }])))

const title = ui.title(city)
const description = ui.description(city, first, last)
const url = `${siteUrl}${localePath({ name: 'ramazan-grad', params: { grad: city.slug } }, lang)}`
const listUrl = `${siteUrl}${localePath({ name: 'ramazan' }, lang)}`
const homeUrl = `${siteUrl}${localePath('/', lang) === '/' ? '' : localePath('/', lang)}`

useSeoMeta({
  title: () => `${title} | Niyyah`,
  description: () => description,
  ogTitle: () => title,
  ogDescription: () => description,
  ogUrl: url,
  ogImage: `${siteUrl}${ogImage}`,
})

useHead(() => ({
  script: [{
    key: 'ld-json',
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'FAQPage', inLanguage: lang, mainEntity: questions.map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } })) },
        { '@type': 'BreadcrumbList', itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Niyyah', item: homeUrl },
          { '@type': 'ListItem', position: 2, name: ui.name, item: listUrl },
          { '@type': 'ListItem', position: 3, name: city.name, item: url },
        ] },
      ],
    }),
  }],
}))

// Današnji red se istakne tek u pregledaču: stranica je statična.
const today = ref('')
onMounted(() => {
  const d = new Date()
  today.value = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
})
</script>

<template>
  <div>
    <SiteHeader />
    <main id="sadrzaj" class="rm">
      <div class="wrap">
        <nav class="crumbs" aria-label="Breadcrumb">
          <NuxtLink :to="localePath('/', lang)">{{ ui.home }}</NuxtLink>
          <span aria-hidden="true"> / </span>
          <NuxtLink :to="localePath({ name: 'ramazan' }, lang)">{{ ui.name }}</NuxtLink>
        </nav>
        <div class="rm__body">
          <h1 class="h2">{{ ui.h1(city) }}</h1>
          <p class="rm__p">{{ ui.moon }}</p>

          <table class="rm__t">
            <thead>
              <tr>
                <th scope="col">{{ ui.cols.n }}</th>
                <th scope="col">{{ ui.cols.date }}</th>
                <th v-if="first.imsak" scope="col">{{ ui.cols.imsak }}</th>
                <th scope="col">{{ ui.cols.fajr }}</th>
                <th scope="col">{{ ui.cols.iftar }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="d in days" :key="d.n" :class="{ 'is-today': d.iso === today }">
                <td>{{ d.n }}{{ d.n === 30 ? '*' : '' }}</td>
                <td>{{ ramadanDate(d.iso, lang) }}</td>
                <td v-if="d.imsak">{{ d.imsak }}</td>
                <td>{{ d.fajr }}</td>
                <td><strong>{{ d.iftar }}</strong></td>
              </tr>
            </tbody>
          </table>
          <p class="rm__note">* {{ ui.dayThirty }}</p>
          <p class="rm__note">{{ source }}</p>

          <section class="rm__faq">
            <h2 class="h3">{{ ui.faq }}</h2>
            <template v-for="x in questions" :key="x.q">
              <h3>{{ x.q }}</h3>
              <p>{{ x.a }}</p>
            </template>
          </section>

          <RamadanGuideLink :lang="lang" />

          <nav v-if="others.length" class="rm__more" :aria-label="ui.others">
            <h2 class="h3">{{ ui.others }}</h2>
            <ul>
              <li v-for="c in others" :key="c.id">
                <NuxtLink :to="localePath({ name: 'ramazan-grad', params: { grad: c.slug } }, lang)">{{ c.name }}</NuxtLink>
              </li>
            </ul>
          </nav>
        </div>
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
.rm__body { max-width: 46rem; }
.rm__p { margin-top: 1.25rem; color: var(--ink-2); line-height: 1.7; }
.rm__t { width: 100%; margin-top: 2rem; border-collapse: collapse; font-variant-numeric: tabular-nums; }
.rm__t th, .rm__t td { padding: 0.6rem 0.5rem; border-bottom: 1px solid var(--line); text-align: start; vertical-align: bottom; }
.rm__t th { font-size: var(--fs-small); font-weight: 500; color: var(--ink-2); }
.rm__t strong { font-weight: 500; }
.rm__t .is-today { background: var(--paper-2); }
.rm__note { margin-top: 0.9rem; font-size: var(--fs-small); color: var(--ink-2); }
.rm__faq { margin-top: 3rem; }
.rm__faq h3 { margin-top: 1.4rem; font-size: 1.05rem; font-weight: 500; }
.rm__faq p { margin-top: 0.4rem; color: var(--ink-2); line-height: 1.7; }
.rm__more { margin: 3rem 0 4rem; }
.rm__more ul { display: flex; flex-wrap: wrap; gap: 0.5rem 1.25rem; margin: 1rem 0 0; padding: 0; list-style: none; }
.rm__more a { color: var(--ink); }
</style>
