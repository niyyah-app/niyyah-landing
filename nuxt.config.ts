import { existsSync } from 'node:fs'

// Bez `www.` — to je ono što `CNAME` stvarno poslužuje, a `www.` se samo
// preusmjerava na njega.
//
// Odavde ide sve što stranica tvrdi o sebi: `canonical`, `og:url`, svih
// 41 `hreflang`, i sitemap. Dok je ovdje stajao `www.`, svaka od tih
// adresa je pokazivala na host koji vraća 301 na pravi. Google traži da
// `hreflang` veze idu na kanonske adrese do kojih se stiže bez
// preusmjerenja i da budu uzajamne; kad nisu, cijelu grupu jezika
// odbacuje. To znači da četrdeset prijevoda — malajski, indonežanski,
// turski, arapski — nikad nije ni bilo povezano kao verzije iste
// stranice, pa ih pretraga nema razloga ponuditi nikome ko traži na tom
// jeziku. Sitemap je uz to bio „cross-submission": na jednom hostu, a
// nabraja adrese drugog.
const siteUrl = 'https://niyyahmarriage.com'

// Linkovi na Niyyah u trgovinama. App Store: ASC aplikacija 6825982279
// (Puzzles IT OÜ, com.niyyahmarriagehalal.app); stranica radi tek po objavi.
// Google Play, kad aplikacija postoji:
//   https://play.google.com/store/apps/details?id=com.niyyahmarriagehalal.app
const appStoreUrl = 'https://apps.apple.com/app/id6825982279'
const googlePlayUrl = 'https://play.google.com/store/apps/details?id=com.niyyahmarriagehalal.app'

// Trgovine u kojima je Niyyah već objavljen (1.11.): Google Play od 30.10.,
// App Store čeka Appleov pregled. Dugme objavljene trgovine vodi na nju;
// ostalo je prigušeno, kao „uskoro" — i kad je appLaunched true, jer bi
// link vodio na stranicu koje još nema. Kad Apple odobri: appStoreLive = true.
// Tada promijeni i rečenicu o iOS-u u public/llms.txt (statična je, ne čita ovo).
const googlePlayLive = true
const appStoreLive = false

// true: CTA je „Preuzmi Niyyah" + dugmad trgovina. false: lista čekanja.
// Od 1.11. true (vlasnik: bez „javi mi kad Niyyah krene"); koja trgovina
// stvarno vodi na aplikaciju određuju googlePlayLive i appStoreLive ispod.
const appLaunched = true

// Trenutak objave, po sarajevskom vremenu (CET, +01:00 poslije 25.10.).
// Odbrojavanje u hero sekciji broji do njega i nestaje kad prođe ili kad je
// appLaunched true. Prazan string: nema odbrojavanja.
const launchAt = '2026-10-28T00:00:00+01:00'

// Build pada ako se tvrdi da je aplikacija izašla, a linkovi su prazni — to bi
// bila dugmad koja ne vode nigdje. Dok je appLaunched false nema ni dugmadi,
// pa ni šta da pukne: CTA je lista čekanja. Kad se prebaci na true, brana traži
// linkove.
const isBuild = process.argv.some((a) => a === 'build' || a === 'generate')
if (isBuild && appLaunched && (!appStoreUrl || !googlePlayUrl)) {
  throw new Error('Upiši appStoreUrl i googlePlayUrl na vrhu nuxt.config.ts prije builda.')
}
if (isBuild && ((googlePlayLive && !googlePlayUrl) || (appStoreLive && !appStoreUrl))) {
  throw new Error('Trgovina je označena kao objavljena, a link je prazan — upiši ga u nuxt.config.ts.')
}

// Ako postoji public/og-image.jpg koristi se on, inače logo (vidi SLIKE.md).
const ogImage = existsSync('public/og-image.jpg') ? '/og-image.jpg' : '/favicon-512.jpg'

export default defineNuxtConfig({
  compatibilityDate: '2026-09-01',
  devtools: { enabled: false },

  modules: ['@nuxtjs/i18n', '@nuxtjs/sitemap', '@nuxt/fonts'],

  css: ['~/assets/css/main.css'],

  site: {
    url: siteUrl,
    name: 'Niyyah',
  },

  runtimeConfig: {
    public: {
      siteUrl,
      ogImage,
      appLaunched,
      launchAt,
      appStoreUrl,
      googlePlayUrl,
      googlePlayLive,
      appStoreLive,
      // Lista čekanja: POST { email, locale } → 202. Backend upisuje adresu i
      // prikazuje je u admin portalu; duplikat je uspjeh, ne greška.
      waitlistEndpoint: 'https://api.niyyahmarriage.com/api/waitlist',
      // Broj prijavljenih, za dokaz na stranici. Vraća samo { count }.
      waitlistCountEndpoint: 'https://api.niyyahmarriage.com/api/waitlist/count',
      // Mišljenja članova (vlasnik, 5.11.2026): samo odobrena i s pristankom;
      // ime, zamućena slika, ocjena, tekst, datum. Prazno isključuje sekciju.
      testimonialsEndpoint: 'https://api.niyyahmarriage.com/api/public/testimonials',
      // Broj članova aktivnih u zadnja 24 sata (vlasnik, 11.11.2026). Samo { active_today }.
      publicStatsEndpoint: 'https://api.niyyahmarriage.com/api/public/stats',
      // Meta pixel za reklame na Facebooku i Instagramu. Nije tajna: svako
      // ko otvori izvor stranice ga vidi. Prazno ga potpuno isključuje.
      metaPixelId: '4603339379933380',
      // Google Analytics 4, ista priča: javan, a prazno ga isključuje.
      gaMeasurementId: 'G-WBZ70LWT2R',
    },
  },

  app: {
    head: {
      htmlAttrs: { lang: 'bs' },
      meta: [
        { name: 'theme-color', content: '#12162b' },
        { name: 'format-detection', content: 'telephone=no' },
      ],
      // Nema <noscript> pixela: slika se slala Meti bez ikakvog pristanka,
      // a traka obećava da se bez „Prihvatam“ s Facebooka ništa ne učitava.
      link: [
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32.png' },
        { rel: 'apple-touch-icon', href: '/favicon-512.jpg' },
      ],
    },
  },

  i18n: {
    baseUrl: siteUrl,
    strategy: 'prefix_except_default',
    defaultLocale: 'bs',
    // Prvih devet su jezici same aplikacije. Ostali su tu zbog reklama i
    // dijaspore: stranica govori jezik posjetioca i kad aplikacija još ne
    // govori, a FAQ mu kaže na kojih devet jezika je aplikacija — da nikome
    // ne obećamo svoj jezik unutra ako ga tamo nema.
    locales: [
      { code: 'bs', language: 'bs-BA', name: 'Bosanski' },
      { code: 'en', language: 'en', name: 'English' },
      { code: 'de', language: 'de', name: 'Deutsch' },
      { code: 'tr', language: 'tr', name: 'Türkçe' },
      { code: 'fr', language: 'fr', name: 'Français' },
      { code: 'id', language: 'id', name: 'Bahasa Indonesia' },
      { code: 'ms', language: 'ms', name: 'Bahasa Melayu' },
      // Pišu se zdesna nalijevo; dir ide u <html> preko useHead u app.vue.
      { code: 'ar', language: 'ar', name: 'العربية', dir: 'rtl' },
      { code: 'ur', language: 'ur', name: 'اردو', dir: 'rtl' },

      // Dodani zbog reklama: susjedstvo, dijaspora i velike muslimanske
      // zajednice koje ne govore ni jedan od gornjih.
      { code: 'sq', language: 'sq', name: 'Shqip' },
      { code: 'sv', language: 'sv', name: 'Svenska' },
      { code: 'nl', language: 'nl', name: 'Nederlands' },
      { code: 'es', language: 'es', name: 'Español' },
      { code: 'it', language: 'it', name: 'Italiano' },
      { code: 'ru', language: 'ru', name: 'Русский' },
      { code: 'bn', language: 'bn', name: 'বাংলা' },
      { code: 'hi', language: 'hi', name: 'हिन्दी' },
      { code: 'fa', language: 'fa', name: 'فارسی', dir: 'rtl' },
      { code: 'az', language: 'az', name: 'Azərbaycanca' },
      { code: 'uz', language: 'uz', name: 'O‘zbekcha' },
      { code: 'sw', language: 'sw', name: 'Kiswahili' },
      { code: 'so', language: 'so', name: 'Soomaali' },
      { code: 'ml', language: 'ml', name: 'മലയാളം' },
      { code: 'ta', language: 'ta', name: 'தமிழ்' },
      { code: 'tl', language: 'tl', name: 'Filipino' },
      { code: 'ku', language: 'ku', name: 'Kurdî' },
      { code: 'ky', language: 'ky', name: 'Кыргызча' },
      { code: 'ha', language: 'ha', name: 'Hausa' },
      { code: 'ps', language: 'ps', name: 'پښتو', dir: 'rtl' },
      { code: 'jv', language: 'jv', name: 'Basa Jawa' },
      { code: 'su', language: 'su', name: 'Basa Sunda' },
      { code: 'gu', language: 'gu', name: 'ગુજરાતી' },
      { code: 'kk', language: 'kk', name: 'Қазақша' },
      { code: 'pa', language: 'pa', name: 'پنجابی', dir: 'rtl' },
      { code: 'sd', language: 'sd', name: 'سنڌي', dir: 'rtl' },
      { code: 'te', language: 'te', name: 'తెలుగు' },
      { code: 'ug', language: 'ug', name: 'ئۇيغۇرچە', dir: 'rtl' },
      { code: 'tg', language: 'tg', name: 'Тоҷикӣ' },
      { code: 'am', language: 'am', name: 'አማርኛ' },
      { code: 'wo', language: 'wo', name: 'Wolof' },
      { code: 'ckb', language: 'ckb', name: 'کوردی', dir: 'rtl' },
    ],

    // Jezik pretraživača odlučuje, ali samo na korijenu.
    //
    // `redirectOn: 'root'` znači da reklama koja vodi na `/` odvede čovjeka
    // na njegov jezik, a direktan link na `/de` ostane njemački — bez ovoga
    // bi svaki dijeljeni link vodio na jezik onoga ko ga je otvorio, ne na
    // jezik koji je dijeljen.
    //
    // Kolačić pamti ručni izbor, pa padajući meni nadjača pretraživač i
    // ostane nadjačan. Stranica je statična (GitHub Pages), pa se ovo
    // odlučuje u pregledaču nakon učitavanja, ne na serveru.
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'niyyah_lang',
      redirectOn: 'root',
      alwaysRedirect: false,
      fallbackLocale: 'bs',
    },
    vueI18n: './i18n.config.ts',
  },

  fonts: {
    defaults: {
      subsets: ['latin', 'latin-ext'],
    },
    families: [
      // Naslov u heru je najveći element prvog ekrana (LCP), pa njegov font
      // kreće odmah, ne tek kad pregledač pročita CSS.
      { name: 'Gloock', provider: 'google', weights: [400], preload: true },
      // Jost nosi i ćirilicu; bez tog podskupa ruski bi pao na sistemski font
      // i stranica bi na ruskom izgledala kao tuđa.
      { name: 'Jost', provider: 'google', weights: [400, 500], subsets: ['latin', 'latin-ext', 'cyrillic', 'cyrillic-ext'] },
      { name: 'Amiri', provider: 'google', weights: [400], subsets: ['arabic'] },
      // Devanagari i bengalsko pismo: Gloock i Jost ih ne pokrivaju.
      { name: 'Noto Serif Devanagari', provider: 'google', weights: [400, 500], subsets: ['devanagari'] },
      { name: 'Noto Serif Bengali', provider: 'google', weights: [400, 500], subsets: ['bengali'] },
      { name: 'Noto Serif Malayalam', provider: 'google', weights: [400, 500], subsets: ['malayalam'] },
      { name: 'Noto Serif Tamil', provider: 'google', weights: [400, 500], subsets: ['tamil'] },
      { name: 'Noto Serif Gujarati', provider: 'google', weights: [400, 500], subsets: ['gujarati'] },
      { name: 'Noto Serif Telugu', provider: 'google', weights: [400, 500], subsets: ['telugu'] },
      { name: 'Noto Serif Ethiopic', provider: 'google', weights: [400, 500], subsets: ['ethiopic'] },
      // Za bilješku uz telefon — jedino mjesto gdje se koristi rukopis.
      { name: 'Caveat', provider: 'google', weights: [500] },
    ],
  },

  hooks: {
    // Bez unaprijednog dohvatanja. Nuxt bi inače odmah po učitavanju skidao
    // tekst svih jezika i velike slike iz donjih sekcija — na mobilnom to
    // otima mrežu od prvog ekrana, a posjetilac od toga koristi jedan jezik.
    'build:manifest': (manifest) => {
      for (const chunk of Object.values(manifest)) chunk.prefetch = false
    },
  },

  sitemap: {
    autoI18n: true,
  },

  nitro: {
    hooks: {
      // 200.html služi samo za /i/KOD (public/_redirects). Pregled linka u
      // porukama ne izvršava JavaScript, pa naslov pozivnice mora biti u njoj.
      'prerender:generate'(route) {
        if (route.route !== '/200.html' || !route.contents) return
        const lead = 'Prijatelj/ica te poziva na Niyyah — mjesto za one koji brak traže s namjerom.'
        const head = [
          '<title>Pozvan/a si na Niyyah | Niyyah</title>',
          `<meta name="description" content="${lead}">`,
          '<meta property="og:title" content="Pozvan/a si na Niyyah">',
          `<meta property="og:description" content="${lead}">`,
          '<meta property="og:site_name" content="Niyyah">',
          '<meta name="robots" content="noindex, nofollow">',
        ].join('')
        route.contents = route.contents.replace('</head>', `${head}</head>`)
      },
    },
    prerender: {
      // `/de` se piše kao de.html, ne de/index.html. Iz podfoldera hosting
      // vraća /de → 308 → /de/, a canonical i hreflang kažu /de — Google bi
      // tako na svakom jeziku dobio adresu koja se preusmjerava.
      autoSubfolderIndex: false,
      routes: ['/', '/en'],
      crawlLinks: true,
    },
  },
})
