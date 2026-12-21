import type { GuideLocale } from '~/guide/registry'

/**
 * Svako često pitanje kao zasebna stranica (vlasnik, 18.12.2026, po uzoru na
 * Muzzov centar pomoći: svako pitanje je svoja adresa u tražilici). Tekst
 * je isti kao u odjeljku s pitanjima na početnoj; ovdje samo dobija adresu,
 * naslov i FAQPage schemu. Samo jezici koji imaju vodič.
 */

/** Adresa iz pitanja: mala slova, bez kvačica, riječi spojene crticom. */
export function faqSlug(q: string): string {
  const s = q
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .replace(/[đĐ]/g, 'dj')
    .replace(/[ıİ]/g, 'i')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-+|-+$/g, '')
  return s.length <= 70 ? s : s.slice(0, 70).replace(/-[^-]*$/, '')
}

export const faqUi: Record<GuideLocale, { title: string; lead: string; more: string; all: string; home: string }> = {
  bs: { title: 'Česta pitanja o Niyyah', lead: 'Kratki odgovori na pitanja koja nam članovi i porodice najčešće postavljaju.', more: 'Ostala pitanja', all: 'Sva pitanja', home: 'Početna' },
  en: { title: 'Niyyah FAQ', lead: 'Short answers to the questions members and families ask us most.', more: 'More questions', all: 'All questions', home: 'Home' },
  de: { title: 'Häufige Fragen zu Niyyah', lead: 'Kurze Antworten auf die Fragen, die uns Mitglieder und Familien am häufigsten stellen.', more: 'Weitere Fragen', all: 'Alle Fragen', home: 'Startseite' },
  tr: { title: 'Niyyah hakkında sık sorulan sorular', lead: 'Üyelerin ve ailelerin bize en sık sorduğu sorulara kısa cevaplar.', more: 'Diğer sorular', all: 'Tüm sorular', home: 'Ana sayfa' },
  id: { title: 'Pertanyaan umum tentang Niyyah', lead: 'Jawaban singkat untuk pertanyaan yang paling sering diajukan anggota dan keluarga.', more: 'Pertanyaan lainnya', all: 'Semua pertanyaan', home: 'Beranda' },
  fr: { title: 'Questions fréquentes sur Niyyah', lead: 'Des réponses courtes aux questions que les membres et les familles nous posent le plus.', more: 'Autres questions', all: 'Toutes les questions', home: 'Accueil' },
  ms: { title: 'Soalan lazim tentang Niyyah', lead: 'Jawapan ringkas kepada soalan yang paling kerap ditanya oleh ahli dan keluarga.', more: 'Soalan lain', all: 'Semua soalan', home: 'Utama' },
  ar: { title: 'الأسئلة الشائعة عن Niyyah', lead: 'إجابات قصيرة عن الأسئلة التي يطرحها علينا الأعضاء والعائلات أكثر من غيرها.', more: 'أسئلة أخرى', all: 'كل الأسئلة', home: 'الرئيسية' },
  ur: { title: 'Niyyah کے بارے میں عام سوالات', lead: 'وہ سوالات جو اراکین اور خاندان ہم سے سب سے زیادہ پوچھتے ہیں، ان کے مختصر جوابات۔', more: 'مزید سوالات', all: 'تمام سوالات', home: 'ہوم' },
  ru: { title: 'Частые вопросы о Niyyah', lead: 'Короткие ответы на вопросы, которые участники и их семьи задают нам чаще всего.', more: 'Другие вопросы', all: 'Все вопросы', home: 'Главная' },
}

/**
 * Ista pitanja po jezicima, istim redom kao u `content/<jezik>.ts` (12 na
 * svakom). Od ovoga idu hreflang i prebacivanje jezika: bez spiska je svaka
 * stranica drugim jezicima davala svoju adresu, pa je 120 stranica slalo
 * Google na 1.080 adresa kojih nema (Search Console 404, 21.12.2026).
 * Promijeniš li pitanje u tekstu, promijeni i adresu ovdje; build inače pada.
 */
export const faqSlugs: Record<GuideLocale, string[]> = {
  bs: [
    'po-cemu-se-niyyah-razlikuje-od-drugih-aplikacija-za-upoznavanje',
    'sta-je-mahrem-i-kako-ga-dodajem',
    'da-li-je-niyyah-halal',
    'sta-su-pitanja-prije-razgovora',
    'ko-moze-vidjeti-moju-lokaciju',
    'kako-se-stitite-od-laznih-profila',
    'ko-stoji-iza-niyyah',
    'dijelite-li-moje-podatke-s-drugima-ili-s-ai-kompanijama',
    'ko-u-timu-vidi-moje-podatke',
    'sta-je-besplatno-a-sta-se-placa-coinsima',
    'mogu-li-privremeno-sakriti-profil',
    'na-kojim-jezicima-je-aplikacija',
  ],
  en: [
    'how-is-niyyah-different-from-other-dating-apps',
    'what-is-a-mahram-and-how-do-i-add-one',
    'is-niyyah-halal',
    'what-are-questions-before-chatting',
    'who-can-see-my-location',
    'how-do-you-protect-against-fake-profiles',
    'who-is-behind-niyyah',
    'do-you-share-my-data-with-others-or-with-ai-companies',
    'who-on-the-team-can-see-my-data',
    'what-is-free-and-what-costs-coins',
    'can-i-hide-my-profile-for-a-while',
    'which-languages-is-the-app-in',
  ],
  de: [
    'wodurch-unterscheidet-sich-niyyah-von-anderen-dating-apps',
    'was-ist-ein-mahram-und-wie-fuge-ich-ihn-hinzu',
    'ist-niyyah-halal',
    'was-sind-fragen-vor-dem-gesprach',
    'wer-kann-meinen-standort-sehen',
    'wie-schutzt-ihr-vor-falschen-profilen',
    'wer-steht-hinter-niyyah',
    'teilt-ihr-meine-daten-mit-anderen-oder-mit-ki-unternehmen',
    'wer-im-team-kann-meine-daten-sehen',
    'was-ist-kostenlos-und-was-kostet-coins',
    'kann-ich-mein-profil-vorubergehend-verbergen',
    'in-welchen-sprachen-gibt-es-die-app',
  ],
  tr: [
    'niyyah-diger-tanisma-uygulamalarindan-nasil-farkli',
    'mahrem-nedir-ve-nasil-eklerim',
    'niyyah-helal-mi',
    'sohbetten-once-sorular-nedir',
    'konumumu-kim-gorebilir',
    'sahte-profillere-karsi-nasil-koruyorsunuz',
    'niyyah-in-arkasinda-kim-var',
    'verilerimi-baskalariyla-ya-da-yapay-zeka-sirketleriyle-paylasiyor',
    'ekipte-verilerimi-kim-gorebilir',
    'ne-ucretsiz-ne-icin-coin-gerekir',
    'profilimi-bir-sure-gizleyebilir-miyim',
    'uygulama-hangi-dillerde',
  ],
  id: [
    'apa-yang-membedakan-niyyah-dari-aplikasi-pacaran-lain',
    'apa-itu-mahram-dan-bagaimana-menambahkannya',
    'apakah-niyyah-halal',
    'apa-itu-pertanyaan-sebelum-percakapan',
    'siapa-yang-bisa-melihat-lokasiku',
    'bagaimana-kalian-melindungi-dari-profil-palsu',
    'siapa-di-balik-niyyah',
    'apakah-kalian-membagikan-dataku-kepada-pihak-lain-atau-kepada',
    'siapa-di-tim-yang-bisa-melihat-dataku',
    'apa-yang-gratis-dan-apa-yang-memakai-koin',
    'bisakah-saya-menyembunyikan-profil-untuk-sementara',
    'aplikasinya-tersedia-dalam-bahasa-apa-saja',
  ],
  fr: [
    'en-quoi-niyyah-differe-t-elle-des-autres-applications-de-rencontre',
    'qu-est-ce-qu-un-mahram-et-comment-l-ajouter',
    'niyyah-est-elle-halal',
    'que-sont-les-questions-avant-la-conversation',
    'qui-peut-voir-ma-position',
    'comment-vous-protegez-vous-des-faux-profils',
    'qui-est-derriere-niyyah',
    'partagez-vous-mes-donnees-avec-d-autres-ou-avec-des-entreprises-d-ia',
    'qui-dans-l-equipe-peut-voir-mes-donnees',
    'qu-est-ce-qui-est-gratuit-et-qu-est-ce-qui-coute-des-pieces',
    'puis-je-masquer-mon-profil-temporairement',
    'dans-quelles-langues-l-application-existe-t-elle',
  ],
  ms: [
    'apa-yang-membezakan-niyyah-daripada-aplikasi-pertemuan-lain',
    'apa-itu-mahram-dan-bagaimana-saya-menambahnya',
    'adakah-niyyah-halal',
    'apa-itu-soalan-sebelum-perbualan',
    'siapa-boleh-melihat-lokasi-saya',
    'bagaimana-anda-melindungi-daripada-profil-palsu',
    'siapa-di-sebalik-niyyah',
    'adakah-anda-berkongsi-data-saya-dengan-pihak-lain-atau-dengan',
    'siapa-dalam-pasukan-boleh-melihat-data-saya',
    'apa-yang-percuma-dan-apa-yang-memerlukan-coin',
    'bolehkah-saya-menyembunyikan-profil-untuk-sementara',
    'aplikasi-ini-dalam-bahasa-apa',
  ],
  ar: [
    'بماذا-تختلف-نية-عن-تطبيقات-التعارف-الاخرى',
    'ما-المحرم-وكيف-اضيفه',
    'هل-نية-حلال',
    'ما-الاسيلة-قبل-المحادثة',
    'من-يستطيع-روية-موقعي',
    'كيف-تحمون-من-الملفات-المزيفة',
    'من-يقف-وراء-نية',
    'هل-تشاركون-بياناتي-مع-اخرين-او-مع-شركات-الذكاء-الاصطناعي',
    'من-في-الفريق-يستطيع-روية-بياناتي',
    'ما-المجاني-وما-الذي-يكلف-عملات',
    'هل-استطيع-اخفاء-ملفي-موقتا',
    'باي-اللغات-التطبيق',
  ],
  ur: [
    'نیہ-دوسری-ڈیٹنگ-ایپس-سے-کیسے-مختلف-ہے',
    'محرم-کیا-ہے-اور-میں-اسے-کیسے-شامل-کروں',
    'کیا-نیہ-حلال-ہے',
    'گفتگو-سے-پہلے-سوالات-کیا-ہیں',
    'میرا-مقام-کون-دیکھ-سکتا-ہے',
    'جعلی-پروفايلوں-سے-کیسے-بچاتے-ہیں',
    'نیہ-کے-پیچھے-کون-ہے',
    'کیا-اپ-میرا-ڈیٹا-دوسروں-یا-ai-کمپنیوں-کے-ساتھ-شیير-کرتے-ہیں',
    'ٹیم-میں-میرا-ڈیٹا-کون-دیکھ-سکتا-ہے',
    'مفت-کیا-ہے-اور-سکوں-سے-کیا-ملتا-ہے',
    'کیا-میں-پروفايل-عارضی-طور-پر-چھپا-سکتی-ہوں',
    'ایپ-کن-زبانوں-میں-ہے',
  ],
  ru: [
    'чем-niyyah-отличается-от-других-приложении-для-знакомств',
    'что-такое-махрам-и-как-его-добавить',
    'является-ли-niyyah-халяльнои',
    'что-такое-вопросы-до-разговора',
    'кто-может-видеть-мое-местоположение',
    'как-вы-защищаете-от-поддельных-профилеи',
    'кто-стоит-за-niyyah',
    'передаете-ли-вы-мои-данные-другим-или-компаниям-ии',
    'кто-в-команде-может-видеть-мои-данные',
    'что-бесплатно-а-что-стоит-монет',
    'могу-ли-я-скрыть-профиль-на-время',
    'на-каких-языках-приложение',
  ],
}
