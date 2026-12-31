/**
 * Pravila u public/_redirects za adrese pitanja s tuđim jezikom u adresi.
 * Od 18. do 21.12.2026. stranice pitanja su Googleu davale 1.080 adresa kojih
 * nema (npr. /de/fragen/da-li-je-niyyah-halal). On ih i dalje pronalazi, pa
 * svaka sad vodi na isto pitanje na pravom jeziku umjesto na 404.
 * Pokretanje: node --experimental-strip-types scripts/faq-redirects.mjs
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { faqSlugs } from '../app/faq/pages.ts'

const base = { bs: '/pitanja', en: '/en/faq', de: '/de/fragen', tr: '/tr/sorular', id: '/id/pertanyaan', fr: '/fr/questions', ms: '/ms/soalan', ar: '/ar/asila', ur: '/ur/sawalat', ru: '/ru/voprosy' }
const seen = new Set()
const rules = []
for (const [lang, own] of Object.entries(faqSlugs)) {
  for (const [other, slugs] of Object.entries(faqSlugs)) {
    if (other === lang) continue
    slugs.forEach((slug, i) => {
      const from = encodeURI(`${base[lang]}/${slug}`)
      if (own.includes(slug) || seen.has(from)) return
      seen.add(from)
      rules.push(`${from} ${encodeURI(`${base[lang]}/${own[i]}`)} 301`)
    })
  }
}
const file = new URL('../public/_redirects', import.meta.url)
const mark = '# Pitanja s adresom drugog jezika (scripts/faq-redirects.mjs)'
const end = '# Kraj pitanja'
// Obična pravila moraju stajati PRIJE prvog s „*“: sve iza njega Cloudflare
// broji kao promjenjivo, a takvih prima najviše 100 (31.12.2026. je zato
// radilo samo prvih stotinjak). Ostalo iz datoteke ide na kraj.
const old = readFileSync(file, 'utf8')
const rest = (old.includes(mark) ? old.split(mark)[0] + (old.split(end)[1] ?? '') : old).trim()
writeFileSync(file, `${mark}\n${rules.join('\n')}\n${end}\n\n${rest}\n`)
console.log(rules.length)
