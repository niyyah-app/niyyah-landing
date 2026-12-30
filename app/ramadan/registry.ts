import times from './times.json'
import { ramadanLocales, type RamadanLocale } from './nav'

export type { RamadanLocale }

/**
 * Ramazanski kalendar po gradovima (31.12.2026, vlasnik: „provjeri konkurenciju
 * … i popravi kod nas"). Muzz izvan svog imena najviše posjeta iz pretrage
 * dobija od iftarskih vremena. Gradovi: oni iz vodiča i velike zajednice u dijaspori.
 *
 * Vremena su u times.json, 30 dana od 8. 2. 2027: [zora, akšam], a za
 * Indoneziju i Maleziju [imsak, subuh, magrib]. Izvori: vaktija.ba (BiH i
 * Novi Pazar), Kemenag (Indonezija), JAKIM (Kuala Lumpur), Diyanetova metoda
 * (Turska, provjerena na Diyanetovoj vaktiji), ostalo računanje metodom
 * navedenom uz grad. Pred ramazan 2028: nova vremena, `first` i godina.
 */
export const FIRST = '2027-02-08'
export const DAYS = 30

type Source = 'vaktija' | 'kemenag' | 'jakim' | 'diyanet' | 'mwl' | 'egypt' | 'ummalqura' | 'dubai' | 'algeria' | 'isna'

interface City {
  id: keyof typeof times
  source: Source
  /** Jezik → [ime, adresa, „u gradu" oblik kad se razlikuje]. */
  names: Partial<Record<RamadanLocale, [string, string, string?]>>
}

export const cities: City[] = [
  { id: 'sarajevo', source: 'vaktija', names: { bs: ['Sarajevo', 'sarajevo', 'Sarajevu'] } },
  { id: 'zenica', source: 'vaktija', names: { bs: ['Zenica', 'zenica', 'Zenici'] } },
  { id: 'tuzla', source: 'vaktija', names: { bs: ['Tuzla', 'tuzla', 'Tuzli'] } },
  { id: 'mostar', source: 'vaktija', names: { bs: ['Mostar', 'mostar', 'Mostaru'] } },
  { id: 'bihac', source: 'vaktija', names: { bs: ['Bihać', 'bihac', 'Bihaću'] } },
  { id: 'travnik', source: 'vaktija', names: { bs: ['Travnik', 'travnik', 'Travniku'] } },
  { id: 'brcko', source: 'vaktija', names: { bs: ['Brčko', 'brcko', 'Brčkom'] } },
  { id: 'novi-pazar', source: 'vaktija', names: { bs: ['Novi Pazar', 'novi-pazar', 'Novom Pazaru'] } },
  { id: 'wien', source: 'mwl', names: { bs: ['Beč', 'bec', 'Beču'], de: ['Wien', 'wien'] } },
  { id: 'graz', source: 'mwl', names: { bs: ['Graz', 'graz', 'Grazu'], de: ['Graz', 'graz'] } },
  { id: 'muenchen', source: 'mwl', names: { bs: ['Minhen', 'minhen', 'Minhenu'], de: ['München', 'muenchen'] } },
  { id: 'berlin', source: 'mwl', names: { de: ['Berlin', 'berlin'] } },
  { id: 'hamburg', source: 'mwl', names: { de: ['Hamburg', 'hamburg'] } },
  { id: 'koeln', source: 'mwl', names: { de: ['Köln', 'koeln'] } },
  { id: 'frankfurt', source: 'mwl', names: { de: ['Frankfurt', 'frankfurt'] } },
  { id: 'stuttgart', source: 'mwl', names: { de: ['Stuttgart', 'stuttgart'] } },
  { id: 'istanbul', source: 'diyanet', names: { tr: ['İstanbul', 'istanbul'] } },
  { id: 'ankara', source: 'diyanet', names: { tr: ['Ankara', 'ankara'] } },
  { id: 'izmir', source: 'diyanet', names: { tr: ['İzmir', 'izmir'] } },
  { id: 'bursa', source: 'diyanet', names: { tr: ['Bursa', 'bursa'] } },
  { id: 'konya', source: 'diyanet', names: { tr: ['Konya', 'konya'] } },
  { id: 'jakarta', source: 'kemenag', names: { id: ['Jakarta', 'jakarta'] } },
  { id: 'surabaya', source: 'kemenag', names: { id: ['Surabaya', 'surabaya'] } },
  { id: 'bandung', source: 'kemenag', names: { id: ['Bandung', 'bandung'] } },
  { id: 'medan', source: 'kemenag', names: { id: ['Medan', 'medan'] } },
  { id: 'semarang', source: 'kemenag', names: { id: ['Semarang', 'semarang'] } },
  { id: 'makassar', source: 'kemenag', names: { id: ['Makassar', 'makassar'] } },
  { id: 'malang', source: 'kemenag', names: { id: ['Malang', 'malang'] } },
  { id: 'yogyakarta', source: 'kemenag', names: { id: ['Yogyakarta', 'yogyakarta'] } },
  { id: 'kuala-lumpur', source: 'jakim', names: { ms: ['Kuala Lumpur', 'kuala-lumpur'] } },
  { id: 'cairo', source: 'egypt', names: { ar: ['القاهرة', 'al-qahira'] } },
  { id: 'alexandria', source: 'egypt', names: { ar: ['الإسكندرية', 'al-iskandariyya'] } },
  { id: 'riyadh', source: 'ummalqura', names: { ar: ['الرياض', 'al-riyadh'] } },
  { id: 'dubai', source: 'dubai', names: { ar: ['دبي', 'dubai'] } },
  { id: 'algiers', source: 'algeria', names: { ar: ['الجزائر العاصمة', 'al-jazair'] } },
  { id: 'london', source: 'mwl', names: { en: ['London', 'london'] } },
  { id: 'birmingham', source: 'mwl', names: { en: ['Birmingham', 'birmingham'] } },
  { id: 'new-york', source: 'isna', names: { en: ['New York', 'new-york'] } },
  { id: 'chicago', source: 'isna', names: { en: ['Chicago', 'chicago'] } },
  { id: 'lagos', source: 'mwl', names: { en: ['Lagos', 'lagos'] } },
  { id: 'abuja', source: 'mwl', names: { en: ['Abuja', 'abuja'] } },
  { id: 'kano', source: 'mwl', names: { en: ['Kano', 'kano'] } },
]

export interface RamadanCity { id: City['id']; name: string; slug: string; inCity: string; source: Source }

export function ramadanCities(lang: RamadanLocale): RamadanCity[] {
  return cities.flatMap((c) => {
    const n = c.names[lang]
    return n ? [{ id: c.id, name: n[0], slug: n[1], inCity: n[2] ?? n[0], source: c.source }] : []
  })
}

/** Adrese istog grada na drugim jezicima; prazno znači da stranice nema. */
export function ramadanSlugs(id: string): Record<RamadanLocale, string> {
  const c = cities.find((x) => x.id === id)
  return Object.fromEntries(ramadanLocales.map((l) => [l, c?.names[l]?.[1] ?? ''])) as Record<RamadanLocale, string>
}

export interface RamadanDay { n: number; iso: string; imsak: string | null; fajr: string; iftar: string }

export function ramadanDays(id: City['id']): RamadanDay[] {
  const rows = times[id] as string[][]
  if (rows?.length !== DAYS) throw new Error(`times.json: ${id} nema ${DAYS} dana`)
  return rows.map((r, i) => ({
    n: i + 1,
    iso: new Date(Date.parse(FIRST) + i * 864e5).toISOString().slice(0, 10),
    imsak: r.length === 3 ? r[0]! : null,
    fajr: r[r.length - 2]!,
    iftar: r[r.length - 1]!,
  }))
}

const BS_MONTHS = ['januara', 'februara', 'marta', 'aprila', 'maja', 'juna', 'jula', 'augusta', 'septembra', 'oktobra', 'novembra', 'decembra']
const BS_DAYS = ['ned', 'pon', 'uto', 'sri', 'čet', 'pet', 'sub']

/** Bosanski nema podataka u ICU-u, pa se piše ručno (kao u vodiču). */
export function ramadanDate(iso: string, lang: RamadanLocale, long = false): string {
  const d = new Date(iso)
  if (lang === 'bs') {
    return long
      ? `${d.getUTCDate()}. ${BS_MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}.`
      : `${BS_DAYS[d.getUTCDay()]}, ${d.getUTCDate()}. ${d.getUTCMonth() + 1}.`
  }
  // ar-EG bi dao istočnoarapske cifre i to je u redu za Egipat, ali vremena su
  // u tabeli zapadnim ciframa, pa neka sve bude isto.
  const tag = lang === 'ar' ? 'ar-EG-u-nu-latn' : lang === 'en' ? 'en-GB' : lang
  return new Intl.DateTimeFormat(tag, long
    ? { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }
    : { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' }).format(d)
}

/** Dužina posta u satima i minutama, od zore do akšama. */
export function fastLength(day: RamadanDay): [number, number] {
  const min = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3))
  const m = min(day.iftar) - min(day.fajr)
  return [Math.floor(m / 60), m % 60]
}

/** Arapski broj i riječ „minuta". */
const arMin = (n: number) => (n >= 3 && n <= 10 ? `${n} دقائق` : `${n} دقيقة`)

interface Ui {
  name: string
  indexTitle: string
  indexDescription: string
  indexLead: string
  title: (c: RamadanCity) => string
  h1: (c: RamadanCity) => string
  description: (c: RamadanCity, first: RamadanDay, last: RamadanDay) => string
  cols: { n: string; date: string; imsak: string; fajr: string; iftar: string }
  dayThirty: string
  moon: string
  faq: string
  q: (c: RamadanCity, first: RamadanDay, last: RamadanDay) => { q: string; a: string }[]
  others: string
  home: string
  marryTitle: string
  marry: string
  marryLink: string
  sources: Partial<Record<Source, string>>
}

export const ramadanUi: Record<RamadanLocale, Ui> = {
  bs: {
    name: 'Ramazan 2027',
    indexTitle: 'Vaktija za ramazan 2027: iftar i sehur po gradovima',
    indexDescription: 'Vrijeme iftara i sehura za ramazan 2027 u Sarajevu, Zenici, Tuzli, Mostaru, Bihaću, Travniku, Brčkom, Novom Pazaru, Beču, Grazu i Minhenu.',
    indexLead: 'Izaberi grad i pogledaj kada nastupa zora i kada je iftar, za svaki dan ramazana 1448. h.',
    title: (c) => `Ramazan 2027 ${c.name}: iftar i sehur, vaktija po danima`,
    h1: (c) => `Vaktija za ramazan 2027: ${c.name}`,
    description: (c, f, l) => `Kada je iftar u ${c.inCity} u ramazanu 2027: prvi dan u ${f.iftar}, trideseti u ${l.iftar}. Zora i akšam za svaki dan, od ${ramadanDate(f.iso, 'bs', true)}`,
    cols: { n: 'Dan', date: 'Datum', imsak: 'Imsak', fajr: 'Zora (kraj sehura)', iftar: 'Akšam (iftar)' },
    dayThirty: 'Trideseti dan važi ako mjesec bude imao 30 dana.',
    moon: 'Prvi dan ramazana očekuje se u ponedjeljak, 8. februara 2027. Početak i kraj mjeseca potvrđuje Islamska zajednica u tvojoj zemlji.',
    faq: 'Česta pitanja',
    q: (c, f, l) => {
      const [a, b] = [fastLength(f), fastLength(l)]
      return [
        { q: 'Kada počinje ramazan 2027?', a: 'Prvi dan posta očekuje se u ponedjeljak, 8. februara 2027. Prva teravija je večer ranije, u nedjelju, 7. februara.' },
        { q: `Kada je iftar u ${c.inCity} prvog dana ramazana?`, a: `Prvog dana akšam nastupa u ${f.iftar}, a zora u ${f.fajr}.` },
        { q: `Koliko traje post u ${c.inCity}?`, a: `Prvog dana ${a[0]} h i ${a[1]} min, a tridesetog ${b[0]} h i ${b[1]} min.` },
        { q: 'Kada je Ramazanski bajram 2027?', a: 'Ako ramazan bude imao 29 dana, Bajram je 9. marta 2027, a ako bude imao 30 dana, 10. marta.' },
      ]
    },
    others: 'Ostali gradovi',
    home: 'Početna',
    marryTitle: 'Ramazan i brak s namjerom',
    marry: 'Niyyah je aplikacija za muslimane i muslimanke koji traže bračnog druga. Ako ovaj ramazan učiš dovu za to, u vodiču smo skupili ono što ljudi najčešće pitaju prije nikaha.',
    marryLink: 'Otvori vodič za brak',
    sources: {
      vaktija: 'Vremena su iz vaktije na vaktija.ba.',
      mwl: 'Vremena su izračunata metodom Svjetske islamske lige (zora 18°). Džemati u dijaspori mogu imati svoju vaktiju s razlikom od nekoliko minuta, pa provjeri i u svom džematu.',
    },
  },
  en: {
    name: 'Ramadan 2027',
    indexTitle: 'Ramadan 2027 timetable: iftar and suhoor times by city',
    indexDescription: 'Iftar and suhoor times for Ramadan 2027 in London, Birmingham, New York, Chicago, Lagos, Abuja and Kano, for each day of the month.',
    indexLead: 'Choose your city to see when the fast begins and when iftar is, for every day of Ramadan 1448 AH.',
    title: (c) => `Ramadan 2027 ${c.name}: iftar and suhoor times`,
    h1: (c) => `Ramadan 2027 timetable for ${c.name}`,
    description: (c, f, l) => `Iftar time in ${c.name} in Ramadan 2027: ${f.iftar} on the first day, ${l.iftar} on the thirtieth. Fajr and Maghrib for every day, from ${ramadanDate(f.iso, 'en', true)}.`,
    cols: { n: 'Day', date: 'Date', imsak: 'Imsak', fajr: 'Fajr (suhoor ends)', iftar: 'Maghrib (iftar)' },
    dayThirty: 'Day thirty applies only if the month has 30 days.',
    moon: 'The first day of fasting is expected on Monday, 8 February 2027. The start and end of the month depend on the moon sighting and on the announcement where you live.',
    faq: 'Frequently asked questions',
    q: (c, f, l) => {
      const [a, b] = [fastLength(f), fastLength(l)]
      return [
        { q: 'When does Ramadan 2027 start?', a: 'The first day of fasting is expected on Monday, 8 February 2027, with the first tarawih the evening before. In some places it may be a day later, depending on the moon.' },
        { q: `What time is iftar in ${c.name} on the first day?`, a: `Maghrib is at ${f.iftar} on the first day, and Fajr is at ${f.fajr}.` },
        { q: `How long is the fast in ${c.name}?`, a: `${a[0]} hours ${a[1]} minutes on the first day and ${b[0]} hours ${b[1]} minutes on the thirtieth.` },
        { q: 'When is Eid al-Fitr 2027?', a: 'If Ramadan starts on 8 February, Eid falls on 9 March 2027 after 29 days of fasting, or on 10 March after 30.' },
      ]
    },
    others: 'Other cities',
    home: 'Home',
    marryTitle: 'Ramadan and marriage with intention',
    marry: 'Niyyah is an app for Muslims who are looking for a spouse. If that is one of your duas this Ramadan, our guide answers the questions people ask most before the nikah.',
    marryLink: 'Open the marriage guide',
    sources: {
      mwl: 'Times are calculated with the Muslim World League method (Fajr 18°). Mosques may use their own timetable that differs by several minutes, so check with yours.',
      isna: 'Times are calculated with the ISNA method (Fajr 15°). Mosques that use another method have an earlier Fajr, so check with yours.',
    },
  },
  de: {
    name: 'Ramadan 2027',
    indexTitle: 'Ramadan-Kalender 2027: Iftar- und Suhur-Zeiten nach Stadt',
    indexDescription: 'Iftar- und Suhur-Zeiten im Ramadan 2027 für Berlin, Hamburg, München, Köln, Frankfurt, Stuttgart, Wien und Graz, Tag für Tag.',
    indexLead: 'Wähle deine Stadt und sieh, wann das Fasten beginnt und wann Iftar ist, für jeden Tag des Ramadan 1448.',
    title: (c) => `Ramadan 2027 ${c.name}: Iftar- und Suhur-Zeiten`,
    h1: (c) => `Ramadan-Kalender 2027 für ${c.name}`,
    description: (c, f, l) => `Wann ist Iftar in ${c.name} im Ramadan 2027? Am ersten Tag um ${f.iftar}, am dreißigsten um ${l.iftar}. Fajr und Maghrib für jeden Tag ab ${ramadanDate(f.iso, 'de', true)}.`,
    cols: { n: 'Tag', date: 'Datum', imsak: 'Imsak', fajr: 'Fajr (Ende Suhur)', iftar: 'Maghrib (Iftar)' },
    dayThirty: 'Der dreißigste Tag gilt nur, wenn der Monat 30 Tage hat.',
    moon: 'Der erste Fastentag wird am Montag, 8. Februar 2027 erwartet. Beginn und Ende des Monats bestätigen die islamischen Gemeinschaften.',
    faq: 'Häufige Fragen',
    q: (c, f, l) => {
      const [a, b] = [fastLength(f), fastLength(l)]
      return [
        { q: 'Wann beginnt der Ramadan 2027?', a: 'Der erste Fastentag wird am Montag, 8. Februar 2027 erwartet, das erste Tarawih-Gebet am Abend davor.' },
        { q: `Wann ist Iftar in ${c.name} am ersten Tag?`, a: `Am ersten Tag ist Maghrib um ${f.iftar} Uhr, Fajr um ${f.fajr} Uhr.` },
        { q: `Wie lange wird in ${c.name} gefastet?`, a: `Am ersten Tag ${a[0]} Stunden und ${a[1]} Minuten, am dreißigsten ${b[0]} Stunden und ${b[1]} Minuten.` },
        { q: 'Wann ist das Zuckerfest 2027?', a: 'Bei 29 Fastentagen am 9. März 2027, bei 30 Fastentagen am 10. März.' },
      ]
    },
    others: 'Weitere Städte',
    home: 'Startseite',
    marryTitle: 'Ramadan und Heiraten mit Absicht',
    marry: 'Niyyah ist eine App für Muslime und Musliminnen, die einen Ehepartner suchen. Wenn du diesen Ramadan dafür Dua machst: Im Ratgeber stehen die Fragen, die vor der Nikah am häufigsten kommen.',
    marryLink: 'Zum Heiratsratgeber',
    sources: {
      mwl: 'Die Zeiten sind nach der Methode der Islamischen Weltliga berechnet (Fajr 18°). Moscheen nutzen teils eigene Kalender, etwa den der Diyanet, die um einige Minuten abweichen. Frag im Zweifel deine Gemeinde.',
    },
  },
  tr: {
    name: 'Ramazan 2027',
    indexTitle: '2027 Ramazan imsakiyesi: şehirlere göre iftar ve sahur vakitleri',
    indexDescription: 'İstanbul, Ankara, İzmir, Bursa ve Konya için 2027 Ramazan imsakiyesi: her gün için imsak ve iftar vakti.',
    indexLead: 'Şehrini seç, 1448 Ramazan ayının her günü için imsak ve iftar vaktini gör.',
    title: (c) => `${c.name} imsakiye 2027: iftar ve sahur vakitleri`,
    h1: (c) => `${c.name} 2027 Ramazan imsakiyesi`,
    description: (c, f, l) => `${c.name} iftar vakti 2027: Ramazan'ın ilk günü ${f.iftar}, otuzuncu gün ${l.iftar}. ${ramadanDate(f.iso, 'tr', true)} tarihinden itibaren her gün için imsak ve iftar.`,
    cols: { n: 'Gün', date: 'Tarih', imsak: 'İmsak', fajr: 'İmsak (sahur biter)', iftar: 'Akşam (iftar)' },
    dayThirty: 'Otuzuncu gün, ay 30 çekerse geçerlidir.',
    moon: 'Ramazan ayının ilk gününün 8 Şubat 2027 Pazartesi olması bekleniyor. Kesin tarih için Diyanet takvimine bak.',
    faq: 'Sık sorulan sorular',
    q: (c, f, l) => {
      const [a, b] = [fastLength(f), fastLength(l)]
      return [
        { q: '2027 Ramazan ne zaman başlıyor?', a: 'İlk orucun 8 Şubat 2027 Pazartesi günü tutulması bekleniyor. İlk teravih bir önceki akşam, 7 Şubat Pazar günü kılınır.' },
        { q: `${c.name} için ilk iftar saat kaçta?`, a: `İlk gün iftar ${f.iftar}, imsak ${f.fajr}.` },
        { q: `${c.name} için oruç kaç saat sürüyor?`, a: `İlk gün ${a[0]} saat ${a[1]} dakika, otuzuncu gün ${b[0]} saat ${b[1]} dakika.` },
        { q: '2027 Ramazan Bayramı ne zaman?', a: 'Ramazan 29 gün çekerse 9 Mart 2027, 30 gün çekerse 10 Mart 2027.' },
      ]
    },
    others: 'Diğer şehirler',
    home: 'Ana sayfa',
    marryTitle: 'Ramazan ve niyetle evlilik',
    marry: 'Niyyah, eş arayan Müslümanlar için bir uygulamadır. Bu Ramazan dualarından biri buysa, nikâhtan önce en çok sorulan soruları rehberimizde topladık.',
    marryLink: 'Evlilik rehberini aç',
    sources: { diyanet: 'Vakitler Diyanet yöntemine göre hesaplanmıştır. İlçelerde birkaç dakika fark olabilir; kesin vakit için Diyanet imsakiyesine bak.' },
  },
  id: {
    name: 'Ramadhan 2027',
    indexTitle: 'Jadwal imsakiyah Ramadhan 2027: imsak dan buka puasa per kota',
    indexDescription: 'Jadwal imsak, subuh dan buka puasa Ramadhan 2027 (1448 H) untuk Jakarta, Surabaya, Bandung, Medan, Semarang, Makassar, Malang dan Yogyakarta.',
    indexLead: 'Pilih kotamu dan lihat waktu imsak, subuh dan buka puasa untuk setiap hari Ramadhan 1448 H.',
    title: (c) => `Jadwal imsakiyah ${c.name} 2027: imsak dan buka puasa`,
    h1: (c) => `Jadwal imsakiyah ${c.name}, Ramadhan 2027`,
    description: (c, f, l) => `Jam buka puasa ${c.name} Ramadhan 2027: ${f.iftar} pada hari pertama, ${l.iftar} pada hari ke-30. Jadwal imsak, subuh dan maghrib setiap hari mulai ${ramadanDate(f.iso, 'id', true)}.`,
    cols: { n: 'Hari', date: 'Tanggal', imsak: 'Imsak', fajr: 'Subuh', iftar: 'Maghrib (buka puasa)' },
    dayThirty: 'Hari ke-30 berlaku jika bulan Ramadhan genap 30 hari.',
    moon: 'Puasa hari pertama diperkirakan Senin, 8 Februari 2027. Tanggal resmi menunggu sidang isbat Kementerian Agama.',
    faq: 'Pertanyaan umum',
    q: (c, f, l) => {
      const [a, b] = [fastLength(f), fastLength(l)]
      return [
        { q: 'Kapan puasa Ramadhan 2027 dimulai?', a: 'Hari pertama puasa diperkirakan Senin, 8 Februari 2027. Tanggal resmi ditetapkan lewat sidang isbat Kementerian Agama.' },
        { q: `Jam berapa buka puasa hari pertama di ${c.name}?`, a: `Pada hari pertama maghrib pukul ${f.iftar}, imsak pukul ${f.imsak} dan subuh pukul ${f.fajr}.` },
        { q: `Berapa lama puasa di ${c.name}?`, a: `Hari pertama ${a[0]} jam ${a[1]} menit, hari ke-30 ${b[0]} jam ${b[1]} menit, dihitung dari subuh sampai maghrib.` },
        { q: 'Kapan Idulfitri 2027?', a: 'Jika puasa dimulai 8 Februari, Idulfitri jatuh pada 9 Maret 2027 bila Ramadhan 29 hari, atau 10 Maret bila 30 hari.' },
      ]
    },
    others: 'Kota lain',
    home: 'Beranda',
    marryTitle: 'Ramadhan dan niat menikah',
    marry: 'Niyyah adalah aplikasi untuk Muslim yang mencari pasangan hidup. Kalau jodoh termasuk doamu di Ramadhan ini, panduan kami menjawab pertanyaan yang paling sering muncul sebelum akad.',
    marryLink: 'Buka panduan menikah',
    sources: { kemenag: 'Waktu mengikuti jadwal salat Kementerian Agama RI untuk kota ini.' },
  },
  ms: {
    name: 'Ramadan 2027',
    indexTitle: 'Waktu berbuka puasa dan imsak Ramadan 2027 (1448H)',
    indexDescription: 'Waktu imsak, subuh dan berbuka puasa Ramadan 2027 (1448H) di Kuala Lumpur, untuk setiap hari.',
    indexLead: 'Pilih bandar anda dan lihat waktu imsak, subuh dan berbuka untuk setiap hari Ramadan 1448H.',
    title: (c) => `Waktu berbuka puasa ${c.name} 2027: imsak dan subuh`,
    h1: (c) => `Waktu berbuka puasa ${c.name}, Ramadan 2027`,
    description: (c, f, l) => `Waktu berbuka puasa ${c.name} Ramadan 2027: ${f.iftar} pada hari pertama, ${l.iftar} pada hari ke-30. Waktu imsak, subuh dan maghrib setiap hari mulai ${ramadanDate(f.iso, 'ms', true)}.`,
    cols: { n: 'Hari', date: 'Tarikh', imsak: 'Imsak', fajr: 'Subuh', iftar: 'Maghrib (berbuka)' },
    dayThirty: 'Hari ke-30 terpakai jika Ramadan genap 30 hari.',
    moon: 'Hari pertama puasa dijangka pada Isnin, 8 Februari 2027. Tarikh rasmi diumumkan oleh Penyimpan Mohor Besar Raja-Raja.',
    faq: 'Soalan lazim',
    q: (c, f, l) => {
      const [a, b] = [fastLength(f), fastLength(l)]
      return [
        { q: 'Bilakah puasa 2027 bermula?', a: 'Hari pertama puasa dijangka pada Isnin, 8 Februari 2027. Tarikh rasmi menunggu pengumuman Penyimpan Mohor Besar Raja-Raja.' },
        { q: `Pukul berapa berbuka puasa hari pertama di ${c.name}?`, a: `Pada hari pertama maghrib masuk pada ${f.iftar}, imsak ${f.imsak} dan subuh ${f.fajr}.` },
        { q: `Berapa lama berpuasa di ${c.name}?`, a: `Hari pertama ${a[0]} jam ${a[1]} minit, hari ke-30 ${b[0]} jam ${b[1]} minit, dari subuh hingga maghrib.` },
        { q: 'Bilakah Hari Raya Aidilfitri 2027?', a: 'Jika puasa bermula 8 Februari, Aidilfitri jatuh pada 9 Mac 2027 selepas 29 hari berpuasa, atau 10 Mac selepas 30 hari.' },
      ]
    },
    others: 'Bandar lain',
    home: 'Utama',
    marryTitle: 'Ramadan dan niat untuk berkahwin',
    marry: 'Niyyah ialah aplikasi untuk Muslim yang mencari pasangan hidup. Jika jodoh antara doa anda pada Ramadan ini, panduan kami menjawab soalan yang paling kerap ditanya sebelum nikah.',
    marryLink: 'Buka panduan nikah',
    sources: { jakim: 'Waktu mengikut zon WLY01 (Kuala Lumpur dan Putrajaya) JAKIM. Semak semula dengan jadual rasmi e-Solat apabila Ramadan hampir tiba.' },
  },
  ar: {
    name: 'رمضان 2027',
    indexTitle: 'إمساكية رمضان 2027: موعد الإفطار والسحور حسب المدينة',
    indexDescription: 'مواعيد الإفطار والسحور في رمضان 2027 (1448 هـ) في القاهرة والإسكندرية والرياض ودبي والجزائر العاصمة، لكل يوم من أيام الشهر.',
    indexLead: 'اختر مدينتك لترى موعد الفجر والإفطار في كل يوم من رمضان 1448 هـ.',
    title: (c) => `إمساكية رمضان 2027 ${c.name}: موعد الإفطار والسحور`,
    h1: (c) => `إمساكية رمضان 2027 في ${c.name}`,
    description: (c, f, l) => `موعد الإفطار في ${c.name} في رمضان 2027: ${f.iftar} في اليوم الأول و${l.iftar} في اليوم الثلاثين. الفجر والمغرب لكل يوم ابتداءً من ${ramadanDate(f.iso, 'ar', true)}.`,
    cols: { n: 'اليوم', date: 'التاريخ', imsak: 'الإمساك', fajr: 'الفجر (نهاية السحور)', iftar: 'المغرب (الإفطار)' },
    dayThirty: 'اليوم الثلاثون إذا أتمّ الشهر ثلاثين يومًا.',
    moon: 'من المتوقع أن يكون أول أيام الصيام يوم الاثنين 8 فبراير 2027. ويتأكد أول الشهر وآخره برؤية الهلال وإعلان الجهة الرسمية في بلدك.',
    faq: 'أسئلة شائعة',
    q: (c, f, l) => {
      const [a, b] = [fastLength(f), fastLength(l)]
      return [
        { q: 'متى يبدأ رمضان 2027؟', a: 'من المتوقع أن يكون أول أيام الصيام يوم الاثنين 8 فبراير 2027، ويتأكد ذلك برؤية الهلال.' },
        { q: `متى موعد الإفطار في ${c.name} في أول يوم من رمضان؟`, a: `أذان المغرب في اليوم الأول ${f.iftar}، وأذان الفجر ${f.fajr}.` },
        { q: `كم عدد ساعات الصيام في ${c.name}؟`, a: `في اليوم الأول ${a[0]} ساعة و${arMin(a[1])}، وفي اليوم الثلاثين ${b[0]} ساعة و${arMin(b[1])}.` },
        { q: 'متى عيد الفطر 2027؟', a: 'إذا بدأ الصيام يوم 8 فبراير فالعيد يوم 9 مارس 2027 إن كان الشهر 29 يومًا، أو يوم 10 مارس إن أتمّ 30 يومًا.' },
      ]
    },
    others: 'مدن أخرى',
    home: 'الرئيسية',
    marryTitle: 'رمضان ونية الزواج',
    marry: 'نِيّة تطبيق للمسلمين والمسلمات الباحثين عن الزواج. إن كان الزواج من دعائك في رمضان، ففي دليلنا إجابات عن أكثر ما يُسأل عنه قبل عقد النكاح.',
    marryLink: 'افتح دليل الزواج',
    sources: {
      egypt: 'المواقيت محسوبة بطريقة الهيئة المصرية العامة للمساحة، وقد تختلف دقيقة أو دقيقتين عن الإمساكية الرسمية.',
      ummalqura: 'المواقيت محسوبة بطريقة تقويم أم القرى، وقد تختلف دقيقة أو دقيقتين عن التقويم الرسمي.',
      dubai: 'المواقيت محسوبة بالطريقة المعتمدة في دبي، وقد تختلف دقيقة أو دقيقتين عن التقويم الرسمي.',
      algeria: 'المواقيت محسوبة بطريقة وزارة الشؤون الدينية والأوقاف الجزائرية، وقد تختلف دقيقة أو دقيقتين عن الرزنامة الرسمية.',
    },
  },
}
