<script setup lang="ts">
const c = useCopy()
const { locale, locales } = useI18n()
const { siteUrl, ogImage, appStoreUrl, googlePlayUrl, googlePlayLive, appStoreLive } = useRuntimeConfig().public
// Samo trgovine u kojima je aplikacija stvarno objavljena (1.11.).
const iosLive = appStoreLive
const androidLive = googlePlayLive
const storeLinks = [iosLive && appStoreUrl, androidLive && googlePlayUrl].filter((u): u is string => Boolean(u))
// Safari na iPhoneu prikazuje traku "Otvori / Preuzmi" iznad stranice.
const appleId = iosLive ? /id(\d+)/.exec(appStoreUrl)?.[1] : undefined

const pageUrl = computed(() => (locale.value === 'bs' ? siteUrl : `${siteUrl}/${locale.value}`))
const image = `${siteUrl}${ogImage}`

useSeoMeta({
  title: () => c.value.meta.title,
  description: () => c.value.meta.description,
  ogTitle: () => c.value.meta.title,
  ogDescription: () => c.value.meta.description,
  ogType: 'website',
  ogSiteName: 'Niyyah Marriage',
  ogUrl: () => pageUrl.value,
  ogImage: image,
  ogImageAlt: () => c.value.meta.ogAlt,
  // Facebook i WhatsApp s dimenzijama prikažu sliku odmah, bez čekanja da je skinu.
  ogImageWidth: ogImage === '/og-image.jpg' ? 1200 : 512,
  ogImageHeight: ogImage === '/og-image.jpg' ? 630 : 512,
  twitterCard: 'summary_large_image',
  twitterTitle: () => c.value.meta.title,
  twitterDescription: () => c.value.meta.description,
  twitterImage: image,
})

useHead(() => ({
  meta: appleId ? [{ key: 'apple-itunes-app', name: 'apple-itunes-app', content: `app-id=${appleId}` }] : [],
  script: [
    {
      key: 'ld-json',
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          // Ime brenda (SEO 30.11.2026): na „niyyah marriage" stranica je bila
          // tek 5., iznad Play i drugih aplikacija sličnog imena. Puno ime,
          // varijante koje ljudi kucaju i profili koji su naši (sameAs) kažu
          // Googleu da je ovo zvanična stranica.
          {
            '@type': 'Organization',
            '@id': `${siteUrl}/#org`,
            name: 'Niyyah Marriage',
            alternateName: ['Niyyah', 'Niyyah Marriage App', 'Niyyah: Muslim Marriage', 'Niyyah Muslim Marriage'],
            url: siteUrl,
            logo: `${siteUrl}/favicon-512.jpg`,
            slogan: c.value.footer.tagline,
            sameAs: [
              ...storeLinks,
              'https://www.facebook.com/profile.php?id=61594020388910',
              'https://www.instagram.com/niyyah__official/',
            ],
          },
          {
            '@type': 'WebSite',
            '@id': `${siteUrl}/#website`,
            url: siteUrl,
            name: 'Niyyah Marriage',
            alternateName: ['Niyyah', 'Niyyah Marriage App'],
            inLanguage: locales.value.map((l) => l.language ?? l.code),
            publisher: { '@id': `${siteUrl}/#org` },
          },
          {
            '@type': 'MobileApplication',
            name: 'Niyyah: Muslim Marriage',
            alternateName: ['Niyyah', 'Niyyah Marriage'],
            // Samo platforme na kojima se aplikacija stvarno može skinuti
            // (appStoreLive / googlePlayLive u nuxt.config.ts): do Appleovog
            // odobrenja „iOS" bi bila tvrdnja koju stranica ne može ispuniti.
            operatingSystem: [iosLive && 'iOS', androidLive && 'Android'].filter(Boolean).join(', ') || undefined,
            applicationCategory: 'LifestyleApplication',
            description: c.value.meta.description,
            url: pageUrl.value,
            // Kvadratna ikonica aplikacije (19.12.2026): AI pretrage (ChatGPT) i
            // Google uz aplikaciju pokazuju ovu sliku, a ne široku og-image.
            image: `${siteUrl}/app-icon-512.png`,
            inLanguage: ['bs', 'en', 'de', 'tr', 'ar', 'id', 'ur', 'ms', 'fr'],
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
            ...(storeLinks.length ? { downloadUrl: storeLinks, sameAs: storeLinks } : {}),
            publisher: { '@id': `${siteUrl}/#org` },
          },
          {
            '@type': 'FAQPage',
            url: pageUrl.value,
            inLanguage: locale.value,
            mainEntity: c.value.faq.items.map((f) => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: { '@type': 'Answer', text: f.a },
            })),
          },
        ],
      }),
    },
  ],
}))
</script>

<template>
  <div>
    <SiteHeader />
    <main>
      <HeroSection />
      <ProblemSection />
      <PillarsSection />
      <!-- Mišljenja članova (vlasnik, 5.11.2026): nema je dok nema odobrenih. Visoko na stranici (vlasnik, 6.12.2026), uz ocjenu s Google Playa. -->
      <TestimonialsSection />
      <MahremSection />
      <HowSection />
      <QuestionsSection />
      <ProfileSection />
      <SafetySection />
      <CommunitySection />
      <LanguagesSection />
      <PricingSection />
      <AboutSection />
      <GuideSection />
      <FaqSection />
      <FinalCta />
    </main>
    <SiteFooter />
  </div>
</template>
