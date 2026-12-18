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
