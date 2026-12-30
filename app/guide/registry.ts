/**
 * Vodič: članci o braku prije braka.
 *
 * Landing odgovara na „koja aplikacija", a ljudi pred brak najviše pitaju
 * „ko je mahrem", „je li to halal", „šta pitati prije braka". Za ta pitanja
 * stranica nije imala šta ponuditi tražilici; vodič je za njih.
 *
 * Članak živi u `app/guide/<jezik>/<slug>.md` (samo tekst, vidi
 * utils/markdown.ts), a ovdje su njegovi podaci. Isti `key` povezuje
 * prijevode istog članka: od njega idu hreflang veze i prebacivanje jezika.
 * Prijevod se ne pravi doslovno — svaki jezik ima svoje riječi kojima ljudi
 * traže, pa naslov i slug idu za njima.
 *
 * Pravila za tekst su ista kao za landing (CLAUDE.md §4 i §7): bez
 * uzvičnika, nikakva tvrdnja o aplikaciji koja tamo nije provjerena, bez
 * fetvi. Vjerski članak navodi izvore i upućuje na imama.
 */

export const guideLocales = ['bs', 'en', 'de', 'tr', 'id', 'fr', 'ms', 'ar', 'ur', 'ru'] as const
export type GuideLocale = (typeof guideLocales)[number]

export function isGuideLocale(code: string): code is GuideLocale {
  return (guideLocales as readonly string[]).includes(code)
}

export interface GuideArticle {
  /** Isti za sve prijevode jednog članka. */
  key: string
  locale: GuideLocale
  slug: string
  title: string
  /** Meta opis i podnaslov, do ~160 znakova. */
  description: string
  /** ISO datum. */
  published: string
  updated: string
  /**
   * Članak o tome kako aplikacija radi, ne o vjeri: bez napomene o fetvama
   * na dnu, jer tu nema vjerske tvrdnje na koju bi se odnosila.
   */
  aboutApp?: true
  /**
   * Stranica za grad (vlasnik, 18.12.2026, po uzoru na Muzzove stranice po
   * gradovima): ime grada kako se piše na tom jeziku. Gradovi se u vodiču
   * vode kao zaseban spisak i svaki grad vodi na ostale gradove svog jezika.
   */
  city?: string
}

export const articles: GuideArticle[] = [
  // ── mahrem ───────────────────────────────────────────────
  {
    key: 'mahrem',
    locale: 'bs',
    slug: 'ko-je-mahrem',
    title: 'Ko je mahrem i koja mu je uloga kad se traži bračni drug',
    description:
      'Ko je mahrem ženi, po čemu se razlikuje od velija i kako porodica može biti uz nju dok upoznaje budućeg supružnika, uživo i preko aplikacije.',
    published: '2026-10-06',
    updated: '2026-10-06',
  },
  {
    key: 'mahrem',
    locale: 'en',
    slug: 'who-is-a-mahram',
    title: 'Who is a mahram, and what is his role when looking for a spouse',
    description:
      'Who counts as a mahram for a woman, how a mahram differs from a wali, and how family can stay involved while she gets to know a potential spouse.',
    published: '2026-10-06',
    updated: '2026-10-06',
  },
  {
    key: 'mahrem',
    locale: 'de',
    slug: 'wer-ist-ein-mahram',
    title: 'Wer ist ein Mahram und welche Rolle hat er bei der Ehepartnersuche',
    description:
      'Wer für eine Frau Mahram ist, wie er sich vom Wali unterscheidet und wie die Familie dabei sein kann, wenn sie einen möglichen Ehepartner kennenlernt.',
    published: '2026-10-06',
    updated: '2026-10-06',
  },
  {
    key: 'mahrem',
    locale: 'tr',
    slug: 'mahrem-kimdir',
    title: 'Mahrem kimdir: kimler mahremdir, kayınbirader ve kuzen mahrem mi',
    description:
      'Bir kadının mahremleri kimlerdir, kayınbirader, kuzen, nişanlı ve süt kardeş mahrem mi, mahremin veliden farkı ve eş ararken mahremin rolü.',
    published: '2026-10-06',
    updated: '2026-11-29',
  },

  // ── je li to halal ───────────────────────────────────────
  {
    key: 'halal',
    locale: 'bs',
    slug: 'da-li-je-upoznavanje-preko-aplikacije-halal',
    title: 'Halal upoznavanje: je li upoznavanje preko aplikacije halal?',
    description:
      'Halal upoznavanje za brak: šta islam traži, šta je u granicama, a šta nije, gdje je porodica i kada upoznavanje preko aplikacije ostaje halal.',
    published: '2026-10-06',
    updated: '2026-11-30',
  },
  {
    key: 'halal',
    locale: 'en',
    slug: 'is-a-muslim-marriage-app-halal',
    title: 'Is it halal to look for a spouse through an app?',
    description:
      'What Islam asks of two people getting to know each other for marriage, where apps go wrong, and what has to be in place for it to stay within the limits.',
    published: '2026-10-06',
    updated: '2026-10-06',
  },
  {
    key: 'halal',
    locale: 'de',
    slug: 'ist-eine-heirats-app-halal',
    title: 'Ist die Ehepartnersuche per App halal?',
    description:
      'Was der Islam beim Kennenlernen für die Ehe verlangt, wo Apps danebenliegen und was gegeben sein muss, damit es in den Grenzen bleibt.',
    published: '2026-10-06',
    updated: '2026-10-06',
  },
  {
    key: 'halal',
    locale: 'tr',
    slug: 'evlilik-uygulamasi-helal-mi',
    title: 'İnternetten tanışıp evlenmek helal mi: evlilik uygulamaları ve İslam',
    description:
      'İnternetten ya da uygulamadan evlilik için tanışmak günah mı: İslam ne ister, uygulamalar nerede yanılır ve tanışma sınırlar içinde nasıl kalır.',
    published: '2026-10-06',
    updated: '2026-11-29',
  },

  // ── pitanja prije braka ──────────────────────────────────
  {
    key: 'pitanja',
    locale: 'bs',
    slug: 'pitanja-prije-braka',
    title: 'Pitanja prije braka: šta pitati prije nego kažete „da"',
    description:
      'Pitanja o vjeri, djeci, selidbi, novcu i porodici koja vrijedi postaviti prije nikaha, i kako ih postaviti a da razgovor ne postane saslušanje.',
    published: '2026-10-06',
    updated: '2026-10-06',
  },
  {
    key: 'pitanja',
    locale: 'en',
    slug: 'questions-to-ask-before-marriage',
    title: 'Questions to ask before marriage in Islam',
    description:
      'Questions about faith, children, moving, money and family worth asking before the nikah, and how to ask them without turning the talk into an interview.',
    published: '2026-10-06',
    updated: '2026-10-06',
  },
  {
    key: 'pitanja',
    locale: 'de',
    slug: 'fragen-vor-der-heirat',
    title: 'Fragen vor der Heirat im Islam',
    description:
      'Fragen zu Glauben, Kindern, Umzug, Geld und Familie, die man vor der Nikah stellen sollte, und wie man sie stellt, ohne dass ein Verhör daraus wird.',
    published: '2026-10-06',
    updated: '2026-10-06',
  },
  {
    key: 'pitanja',
    locale: 'tr',
    slug: 'evlilik-oncesi-sorulacak-sorular',
    title: 'Evlilik öncesi sorular: evlilik görüşmesinde sorulacak sorular',
    description:
      'Evlilik öncesi sorular: evlilik görüşmesinde ve kız istemede neler sorulur; din, çocuk, taşınma, para ve aile hakkında evlilikte sorulan sorular.',
    published: '2026-10-06',
    updated: '2026-11-30',
  },

  // ── nikah, traženje, roditelji, mehr ─────────────────────
  {
    key: 'nikah',
    locale: 'bs',
    slug: 'nikah-uslovi',
    title: 'Uslovi za brak u islamu: nikah, veli, svjedoci i mehr',
    description:
      'Uslovi za brak u islamu: šta je potrebno da bi nikah bio valjan, ko je veli po hanefijskom mezhebu, koliko svjedoka treba, šta je mehr i redoslijed vjenčanja u BiH.',
    published: '2026-10-06',
    updated: '2026-11-12',
  },
  {
    key: 'trazenje',
    locale: 'bs',
    slug: 'kako-traziti-bracnog-druga-u-islamu',
    title: 'Kako tražiti bračnog druga u islamu',
    description:
      'Na šta gledati kod budućeg supružnika, šta kažu hadisi o vjeri i ahlaku, kako se klanja istihara i zašto je nijjet prvi korak.',
    published: '2026-10-06',
    updated: '2026-10-06',
  },
  {
    key: 'roditelji',
    locale: 'bs',
    slug: 'roditelji-i-trazenje-bracnog-druga',
    title: 'Roditelji: kako pomoći djetetu da nađe bračnog druga',
    description:
      'Za oca, majku i staratelja: kako biti uz kćerku ili sina dok traže bračnog druga, a da odluka ostane njihova.',
    published: '2026-10-06',
    updated: '2026-10-06',
  },

  {
    key: 'nikah',
    locale: 'tr',
    slug: 'nikah-sartlari',
    title: 'Nikâh şartları: veli, şahitler, mehir, resmi nikâh ve imam nikâhı',
    description:
      'Dini nikâhın şartları: icap ve kabul, Hanefî mezhebinde veli, iki şahit, mehir; imam nikâhı resmi nikâhtan önce olur mu, müftülükte nikâh.',
    published: '2026-11-16',
    updated: '2026-11-29',
  },
  {
    key: 'trazenje',
    locale: 'tr',
    slug: 'islamda-es-nasil-aranir',
    title: 'İslam’da eş nasıl aranır, eş seçiminde nelere dikkat edilir',
    description:
      'Müstakbel eşte neye bakılır, hadisler din ve ahlak hakkında ne der, istihare namazı nasıl kılınır ve neden ilk adım niyettir.',
    published: '2026-11-16',
    updated: '2026-11-29',
  },
  {
    key: 'roditelji',
    locale: 'tr',
    slug: 'aile-ve-es-secimi',
    title: 'Aile ve eş seçimi: anne baba çocuğuna nasıl yardım eder',
    description:
      'Anne baba ve veli için: çocuğunuz eş ararken yanında olmak, kararı ona bırakmak, aile istemezse ne olur ve görücü usulünde ailenin rolü.',
    published: '2026-11-16',
    updated: '2026-11-29',
  },

  {
    key: 'nikah',
    locale: 'de',
    slug: 'nikah-voraussetzungen',
    title: 'Voraussetzungen der Nikah: Wali, Zeugen, Mahr und Standesamt',
    description:
      'Nikah Voraussetzungen: was eine islamische Ehe gültig macht, wer nach hanafitischer Schule Wali ist, wie viele Zeugen nötig sind und was die Mahr ist.',
    published: '2026-11-16',
    updated: '2026-11-16',
  },
  {
    key: 'trazenje',
    locale: 'de',
    slug: 'ehepartner-finden-im-islam',
    title: 'Ehepartner finden im Islam: Absicht, Charakter und Istichara',
    description:
      'Worauf man bei der muslimischen Partnersuche achtet, was Hadithe über Glauben und Charakter sagen, wie man Istichara betet und warum die Absicht zuerst kommt.',
    published: '2026-11-16',
    updated: '2026-11-16',
  },
  {
    key: 'roditelji',
    locale: 'de',
    slug: 'eltern-und-partnersuche',
    title: 'Eltern und Partnersuche: dem Kind beistehen, ohne zu entscheiden',
    description:
      'Für Vater, Mutter und Vormund: wie man Tochter oder Sohn bei der Suche nach einem Ehepartner begleitet, während die Entscheidung bei ihnen bleibt.',
    published: '2026-11-16',
    updated: '2026-11-16',
  },

  {
    key: 'nikah',
    locale: 'en',
    slug: 'nikah-conditions',
    title: 'Nikah requirements in Islam: wali, witnesses and mahr',
    description:
      'Nikah requirements in Islam: offer and acceptance, the bride\'s consent, two witnesses, the wali in the Hanafi and other schools, mahr, and what is Sunnah.',
    published: '2026-11-16',
    updated: '2026-11-30',
  },
  {
    key: 'trazenje',
    locale: 'en',
    slug: 'how-to-find-a-spouse-in-islam',
    title: 'How to find a spouse in Islam: intention, character, istikhara',
    description:
      'What to look for in a future spouse, what the hadith say about faith and character, how to pray istikhara, and why intention comes first.',
    published: '2026-11-16',
    updated: '2026-11-16',
  },
  {
    key: 'roditelji',
    locale: 'en',
    slug: 'parents-and-finding-a-spouse',
    title: 'The role of parents in finding a spouse in Islam',
    description:
      'For fathers, mothers and guardians: how to stand beside a daughter or son looking for a spouse, while the decision stays theirs.',
    published: '2026-11-16',
    updated: '2026-11-16',
  },
  {
    key: 'mehr',
    locale: 'bs',
    slug: 'mehr',
    title: 'Mehr u islamu: šta je, koliko je i kada se daje',
    description:
      'Šta je mehr po Kur\'anu i sunnetu, kome pripada, mehr muadždžel i muedždžel, hanefijski minimum, umjerenost i kako se mehr imenuje pri nikahu.',
    published: '2026-11-16',
    updated: '2026-11-16',
  },
  {
    key: 'mehr',
    locale: 'en',
    slug: 'mahr',
    title: 'Mahr in Islam: what it is, how much, and when it is given',
    description:
      'What mahr is in the Qur\'an and Sunnah, who it belongs to, prompt and deferred mahr, the Hanafi minimum, moderation, and how it is named at the nikah.',
    published: '2026-11-16',
    updated: '2026-11-16',
  },

  // ── kako aplikacija radi ─────────────────────────────────
  {
    key: 'provjera',
    locale: 'bs',
    slug: 'provjera-profila',
    title: 'Provjera profila: kako Niyyah zna da je osoba stvarna',
    description:
      'Šta se provjerava kad se neko prijavi na Niyyah: selfie od tri sekunde, poređenje sa slikama, šta znači oznaka Verified i ko vidi tvoje slike.',
    published: '2026-11-04',
    updated: '2026-11-04',
    aboutApp: true,
  },
  {
    key: 'provjera',
    locale: 'en',
    slug: 'profile-verification',
    title: 'Profile verification: how Niyyah checks that a member is real',
    description:
      'What is checked when someone joins Niyyah: a three-second selfie, a comparison with the profile photos, what the Verified badge means and who sees your photos.',
    published: '2026-11-04',
    updated: '2026-11-04',
    aboutApp: true,
  },
  {
    key: 'porodica',
    locale: 'bs',
    slug: 'porodica-i-mahrem-u-aplikaciji',
    title: 'Porodica u razgovoru: kako mahrem prati upoznavanje u aplikaciji',
    description:
      'Kako sestra u Niyyah poziva oca, brata ili staratelja, šta mahrem vidi i odobrava, zašto ne može pisati bez dozvole i kako se porodice upoznaju.',
    published: '2026-11-04',
    updated: '2026-11-04',
    aboutApp: true,
  },
  {
    key: 'porodica',
    locale: 'en',
    slug: 'family-and-mahram-in-the-app',
    title: 'Family in the conversation: how a mahram follows it in the app',
    description:
      'How a sister on Niyyah invites her father, brother or guardian, what a mahram sees and approves, why he cannot write without permission, and how families meet.',
    published: '2026-11-04',
    updated: '2026-11-04',
    aboutApp: true,
  },
  {
    key: 'upoznavanje',
    locale: 'bs',
    slug: 'upoznavanje-za-brak',
    title: 'Upoznavanje za brak: vodič za muslimane u BiH i dijaspori',
    description:
      'Kako ide upoznavanje za brak korak po korak: gdje upoznati muslimana ili muslimanku, šta pitati, kako uključiti porodicu i koje greške izbjeći.',
    published: '2026-11-12',
    updated: '2026-11-30',
  },
  {
    key: 'izbor',
    locale: 'bs',
    slug: 'kako-izabrati-aplikaciju-za-brak',
    title: 'Kako izabrati aplikaciju za brak: deset stvari koje treba provjeriti',
    description:
      'Na šta paziti kod aplikacije za brak za muslimane: ko ti može pisati, može li porodica biti uz tebe, provjera profila, slike, prijave, cijena i podaci.',
    published: '2026-11-04',
    updated: '2026-11-04',
    aboutApp: true,
  },
  {
    key: 'izbor',
    locale: 'en',
    slug: 'how-to-choose-a-muslim-marriage-app',
    title: 'Nikah app or Muslim marriage app: how to choose, ten things to check',
    description:
      'How to choose a nikah app: who can message you, whether family can be involved, verification, photo privacy, reports, pricing and your data.',
    published: '2026-11-04',
    updated: '2026-12-14',
    aboutApp: true,
  },
  {
    key: 'izbor',
    locale: 'de',
    slug: 'muslimische-heirats-app-auswaehlen',
    title: 'Muslimische Heirats-App auswählen: zehn Dinge zum Prüfen',
    description:
      'Worauf du bei einer muslimischen Heirats-App achten solltest: wer dir schreibt, Familie im Gespräch, Profilprüfung, Fotos, Meldungen, Preise und Daten.',
    published: '2026-11-16',
    updated: '2026-11-16',
    aboutApp: true,
  },
  {
    key: 'provjera',
    locale: 'de',
    slug: 'profilpruefung',
    title: 'Profilprüfung: wie Niyyah prüft, ob ein Mitglied echt ist',
    description:
      'Was bei der Anmeldung in Niyyah geprüft wird: ein Selfie von drei Sekunden, der Vergleich mit den Fotos, was „verifiziert" bedeutet und wer deine Fotos sieht.',
    published: '2026-11-16',
    updated: '2026-11-16',
    aboutApp: true,
  },
  // ── bs, 18.11.2026 (vlasnik: „napravi članke na bosanskom") ──
  {
    key: 'prvi-susret',
    locale: 'bs',
    slug: 'prvi-susret-prije-braka',
    title: 'Prvi susret prije braka: kako ga urediti uz porodicu i u granicama',
    description:
      'Prvi susret prije braka u islamu: zašto je viđanje sunnet, kako ga urediti uz mahrema i bez osamljivanja, šta dogovoriti, pitati i gledati.',
    published: '2026-11-18',
    updated: '2026-11-18',
  },
  {
    key: 'prvi-susret',
    locale: 'tr',
    slug: 'evlilik-gorusmesi',
    title: 'Evlilik görüşmesi: görücü usulü ilk görüşme nasıl yapılır',
    description:
      'Evlilik görüşmesi ve kız görme İslam\'da nasıl yapılır: görüşmek neden sünnettir, mahrem ve aileyle halvetsiz görüşme, nelere bakılır, ne konuşulur.',
    published: '2026-11-22',
    updated: '2026-11-22',
  },
  {
    key: 'kiz-isteme',
    locale: 'tr',
    slug: 'kiz-isteme',
    title: 'Kız isteme nasıl olur: hazırlık, neler konuşulur, söz ve nişan',
    description:
      'Kız isteme İslam\'da ve gelenekte nasıl yapılır: kızın rızası, hazırlık, o akşam neler konuşulur, mehir, söz ve nişanın nikâhtan farkı ve sınırlar.',
    published: '2026-11-23',
    updated: '2026-11-23',
  },
  {
    key: 'taaruf',
    locale: 'id',
    slug: 'taaruf',
    title: 'Pengertian ta\'aruf dalam Islam: maksud, dasar, dan prosesnya',
    description:
      'Apa maksud ta\'aruf dalam Islam? Pengertian ta\'aruf, bedanya dengan pacaran, dalil dan batasannya, serta proses langkah demi langkah sampai khitbah.',
    published: '2026-11-23',
    updated: '2026-12-09',
  },
  {
    key: 'taaruf-pertanyaan',
    locale: 'id',
    slug: 'contoh-pertanyaan-taaruf',
    title: 'Contoh pertanyaan ta\'aruf: dari tukar CV sampai sebelum khitbah',
    description:
      'Contoh pertanyaan ta\'aruf per topik dan tahap: agama, visi pernikahan, keluarga, keuangan, anak, kesehatan. Cara bertanya sopan dan tanda bahaya.',
    published: '2026-12-09',
    updated: '2026-12-09',
  },
  {
    key: 'mas-kahwin-negeri',
    locale: 'ms',
    slug: 'kadar-mas-kahwin-mengikut-negeri',
    title: 'Kadar mas kahwin mengikut negeri: Selangor, Sabah dan 12 negeri lain',
    description:
      'Kadar mas kahwin setiap negeri di Malaysia, dengan sumber dan tahun. Apa maksud julat nilai, beza dengan wang hantaran, tunai atau berhutang.',
    published: '2026-12-09',
    updated: '2026-12-09',
  },
  {
    key: 'taaruf',
    locale: 'ms',
    slug: 'maksud-taaruf-dalam-islam',
    title: 'Maksud ta\'aruf dalam Islam: dalil, batas dan langkah hingga bertunang',
    description:
      'Maksud ta\'aruf dalam Islam, dalilnya, beza dengan bercinta, peranan wali dan keluarga, serta langkah merisik, meminang dan bertunang.',
    published: '2026-12-09',
    updated: '2026-12-09',
  },
  {
    key: 'nikah-sahidi',
    locale: 'tr',
    slug: 'nikah-sahidi-kimler-olabilir',
    title: 'Nikâh şahidi kimler olabilir, kimler olamaz: dini ve resmi nikâhta şahit',
    description:
      'Nikâh şahidi kim olamaz: Hanefî ve Şâfiî mezhebinde şahitlik şartları, akraba, kadın ve yabancı şahit, resmi nikâhta şahit ve nikâhta sorulan sorular.',
    published: '2026-12-09',
    updated: '2026-12-09',
  },
  {
    key: 'iddet-yeniden-evlilik',
    locale: 'tr',
    slug: 'bosandiktan-sonra-ne-zaman-evlenilir',
    title: 'Boşandıktan sonra ne zaman evlenilir: iddet, 300 gün ve aynı kişiyle tekrar evlenmek',
    description:
      'Boşanan kişi ne zaman evlenebilir: iddet süreleri, TMK 300 gün kuralı ve kaldırılması, boş ol dedikten sonra tekrar evlenmek, üç talak ve hülle.',
    published: '2026-12-09',
    updated: '2026-12-09',
  },
  {
    key: 'es-ve-anne-baba',
    locale: 'tr',
    slug: 'es-mi-anne-baba-mi-oncelikli',
    title: 'Evlilikte eş mi, anne baba mı öncelikli: İslam\'da haklar ve denge',
    description:
      'Eş mi yoksa anne baba mı önceliklidir: ana babaya iyilik, eşin hakları, ayrı ev hakkı, gelin-kaynana sorunları ve evlenmeden önce konuşulacaklar.',
    published: '2026-12-09',
    updated: '2026-12-09',
  },
  {
    key: 'dopisivanje',
    locale: 'bs',
    slug: 'dopisivanje-prije-braka',
    title: 'Dopisivanje prije braka: šta je halal i gdje je granica',
    description:
      'Dopisivanje prije braka i halal granice: svrha braka, pristojan ton, bez udvaranja, porodica uz tebe, i kako od poruka doći do susreta porodica.',
    published: '2026-11-18',
    updated: '2026-11-18',
  },
  {
    key: 'nakon-razvoda',
    locale: 'bs',
    slug: 'brak-nakon-razvoda',
    title: 'Brak nakon razvoda u islamu: bez stida, s iskrenošću i porodicom',
    description:
      "Brak nakon razvoda u islamu: primjeri iz sire, iddet prema Kur'anu, djeca iz prethodnog braka, kada reći budućem supružniku i kako uključiti porodicu.",
    published: '2026-11-18',
    updated: '2026-11-18',
  },
  {
    key: 'prevare',
    locale: 'bs',
    slug: 'lazni-profili-i-prevare',
    title: 'Lažni profili i prevare pri upoznavanju: kako prepoznati prevaranta',
    description:
      'Kako prepoznati lažni profil i prevaru pri upoznavanju preko interneta: traženje novca, žurba, bijeg od videa i porodice. Šta nikad ne slati i šta uraditi.',
    published: '2026-11-18',
    updated: '2026-11-18',
    aboutApp: true,
  },
  {
    key: 'profil',
    locale: 'bs',
    slug: 'kako-napisati-profil-za-brak',
    title: 'Kako napisati profil za brak: šta napisati o sebi i šta izbjegavati',
    description:
      'Kako napisati profil za brak: iskrene slike, kratak opis, jasno o namazu, djeci, selidbi i prethodnom braku. Šta napisati o sebi, a šta izbjeći u opisu.',
    published: '2026-11-18',
    updated: '2026-11-18',
    aboutApp: true,
  },
  {
    key: 'dijaspora',
    locale: 'bs',
    slug: 'upoznavanje-muslimana-u-njemackoj-i-austriji',
    title: 'Upoznavanje muslimana u Njemačkoj i Austriji za brak',
    description:
      'Upoznavanje muslimana i muslimanki za brak u Njemačkoj, Austriji i Švicarskoj: gdje tražiti, šta pitati, nikah i Standesamt, i porodica iz BiH.',
    published: '2026-11-18',
    updated: '2026-11-30',
    aboutApp: true,
  },
  {
    key: 'mehr',
    locale: 'de',
    slug: 'mahr-im-islam',
    title: 'Brautgabe im Islam (Mahr): Pflicht, Höhe und Bedeutung',
    description:
      'Die Brautgabe im Islam (Mahr): wem sie gehört, wie hoch sie ist, sofortige und aufgeschobene Mahr, der Unterschied zur Mitgift und was bei Scheidung gilt.',
    published: '2026-11-23',
    updated: '2026-11-30',
  },
  {
    key: 'porodica',
    locale: 'de',
    slug: 'familie-und-mahram-in-der-app',
    title: 'Familie im Gespräch: wie ein Mahram in der App mitliest',
    description:
      'Wie eine Schwester in Niyyah einen Mahram einlädt, wie seine Identität geprüft wird, was er sieht und entscheidet und wie die Familien in Kontakt kommen.',
    published: '2026-11-23',
    updated: '2026-11-23',
    aboutApp: true,
  },
  {
    key: 'mehr',
    locale: 'tr',
    slug: 'mehir-nedir',
    title: 'Mehir nedir, ne kadar olur, kaç gram altın: İslam\'da mehir',
    description:
      'Kur\'an ve sünnete göre mehir nedir, kime aittir, mehr-i muaccel ve müeccel, Hanefî mezhebinde en az miktar, ölçülülük ve mehrin dini nikâhta söylenmesi.',
    published: '2026-11-23',
    updated: '2026-11-29',
  },
  {
    key: 'provjera',
    locale: 'tr',
    slug: 'profil-dogrulama',
    title: 'Profil doğrulama: Niyyah bir üyenin gerçek olduğunu nasıl anlar',
    description:
      'Niyyah\'a kayıtta neler kontrol edilir: üç saniyelik selfie, fotoğraflarla karşılaştırma, doğrulanmış profil işareti ne demek ve fotoğraflarını kim görür.',
    published: '2026-11-23',
    updated: '2026-11-23',
    aboutApp: true,
  },
  {
    key: 'porodica',
    locale: 'tr',
    slug: 'uygulamada-aile-ve-mahrem',
    title: 'Sohbette aile: mahrem uygulamada tanışmayı nasıl takip eder',
    description:
      'Niyyah\'ta bir kız kardeş babasını, ağabeyini ya da velisini nasıl davet eder, mahrem neyi görür ve onaylar, neden izinsiz yazamaz ve aileler nasıl tanışır.',
    published: '2026-11-23',
    updated: '2026-11-23',
    aboutApp: true,
  },
  {
    key: 'izbor',
    locale: 'tr',
    slug: 'evlilik-uygulamasi-nasil-secilir',
    title: 'Müslüman evlilik uygulaması nasıl seçilir: kontrol edilecek on şey',
    description:
      'Müslüman evlilik uygulamasında neye bakılır: sana kim yazabilir, aile sürece katılabilir mi, profil doğrulama, fotoğraflar, şikâyetler, fiyatlar ve veriler.',
    published: '2026-11-23',
    updated: '2026-11-23',
    aboutApp: true,
  },
  {
    key: 'mahrem',
    locale: 'id',
    slug: 'siapa-saja-mahram',
    title: 'Siapa saja mahram, dan apa perannya saat mencari jodoh',
    description:
      'Siapa saja mahram bagi perempuan, bedanya dengan wali nikah, dan bagaimana keluarga ikut mendampingi saat ta\'aruf, langsung maupun lewat aplikasi.',
    published: '2026-11-23',
    updated: '2026-11-23',
  },
  {
    key: 'halal',
    locale: 'id',
    slug: 'hukum-mencari-jodoh-lewat-aplikasi',
    title: 'Hukum mencari jodoh lewat aplikasi: halal atau tidak?',
    description:
      'Apa yang diminta Islam saat berkenalan untuk menikah, di mana aplikasi kencan keliru, dan apa yang harus ada agar mencari jodoh lewat aplikasi tetap terjaga.',
    published: '2026-11-23',
    updated: '2026-11-23',
  },
  {
    key: 'pitanja',
    locale: 'id',
    slug: 'pertanyaan-sebelum-menikah',
    title: 'Pertanyaan sebelum menikah yang perlu dibicarakan calon suami istri',
    description:
      'Pertanyaan tentang agama, anak, tempat tinggal, keuangan, dan keluarga sebelum akad nikah, dan cara menanyakannya tanpa terasa seperti interogasi.',
    published: '2026-11-23',
    updated: '2026-11-23',
  },
  {
    key: 'nikah',
    locale: 'id',
    slug: 'syarat-dan-rukun-nikah',
    title: 'Syarat dan rukun nikah: wali, saksi, mahar, dan pencatatan di KUA',
    description:
      'Rukun dan syarat sah nikah menurut mazhab Syafi\'i: ijab kabul, wali nikah, dua saksi, mahar, batas usia, serta pencatatan nikah di KUA.',
    published: '2026-11-23',
    updated: '2026-11-23',
  },
  {
    key: 'trazenje',
    locale: 'id',
    slug: 'cara-mencari-jodoh-dalam-islam',
    title: 'Cara mencari jodoh dalam Islam: niat, akhlak, dan istikharah',
    description:
      'Apa yang dilihat dari calon pasangan, apa kata hadis tentang agama dan akhlak, cara shalat istikharah, dan mengapa mencari jodoh dimulai dari niat.',
    published: '2026-11-23',
    updated: '2026-11-23',
  },
  {
    key: 'roditelji',
    locale: 'id',
    slug: 'peran-orang-tua-mencari-jodoh',
    title: 'Peran orang tua dalam mencari jodoh untuk anak',
    description:
      'Untuk ayah, ibu, dan wali: cara mendampingi putri atau putra yang mencari jodoh, sementara keputusan tetap ada di tangan mereka.',
    published: '2026-11-23',
    updated: '2026-11-23',
  },
  {
    key: 'mehr',
    locale: 'id',
    slug: 'mahar-dalam-islam',
    title: 'Mahar dalam Islam: arti, besarnya, dan cara menyebutkannya saat akad',
    description:
      'Apa itu mahar menurut Al-Qur\'an dan sunnah, milik siapa, mahar tunai dan ditangguhkan, batasnya menurut mazhab, kesederhanaan, dan penyebutannya saat akad.',
    published: '2026-11-23',
    updated: '2026-11-23',
  },
  {
    key: 'provjera',
    locale: 'id',
    slug: 'verifikasi-profil',
    title: 'Verifikasi profil: cara Niyyah memastikan anggota itu orang sungguhan',
    description:
      'Apa yang diperiksa saat mendaftar di Niyyah: swafoto tiga detik, perbandingan dengan foto profil, arti tanda terverifikasi, dan siapa yang melihat fotomu.',
    published: '2026-11-23',
    updated: '2026-11-23',
    aboutApp: true,
  },
  {
    key: 'porodica',
    locale: 'id',
    slug: 'keluarga-dan-mahram-di-aplikasi',
    title: 'Keluarga ikut menjaga: cara mahram mendampingi ta\'aruf di aplikasi',
    description:
      'Cara perempuan di Niyyah mengajak ayah, saudara, atau wali, apa yang dilihat dan disetujui mahram, mengapa ia perlu izin untuk menulis, dan langkah ke keluarga.',
    published: '2026-11-23',
    updated: '2026-11-23',
    aboutApp: true,
  },
  {
    key: 'izbor',
    locale: 'id',
    slug: 'cara-memilih-aplikasi-taaruf',
    title: 'Cara memilih aplikasi ta\'aruf: sepuluh hal yang perlu diperiksa',
    description:
      'Yang perlu diperiksa dari aplikasi ta\'aruf: siapa yang bisa mengirim pesan, peran keluarga, verifikasi, privasi foto, laporan, biaya, dan data pribadi.',
    published: '2026-11-23',
    updated: '2026-11-23',
    aboutApp: true,
  },
  {
    key: 'mahrem',
    locale: 'fr',
    slug: 'qui-est-mahram',
    title: 'Qui est mahram et quel est son rôle dans la recherche d’un époux',
    description:
      'Qui est mahram pour une femme, en quoi le mahram diffère du wali, et comment la famille reste présente quand elle apprend à connaître un futur époux.',
    published: '2026-11-23',
    updated: '2026-11-23',
  },
  {
    key: 'halal',
    locale: 'fr',
    slug: 'application-mariage-musulman-halal',
    title: 'Chercher un époux par une application, est-ce halal ?',
    description:
      'Ce que l’islam demande à deux personnes qui se connaissent en vue du mariage, où les applications se trompent, et ce qu’il faut pour rester dans les limites.',
    published: '2026-11-23',
    updated: '2026-11-23',
  },
  {
    key: 'pitanja',
    locale: 'fr',
    slug: 'questions-avant-le-mariage',
    title: 'Questions à poser avant le mariage en islam',
    description:
      'Questions sur la religion, les enfants, le déménagement, l’argent et la famille à poser avant le nikah, et comment les poser sans en faire un interrogatoire.',
    published: '2026-11-23',
    updated: '2026-11-23',
  },
  {
    key: 'nikah',
    locale: 'fr',
    slug: 'conditions-du-nikah',
    title: 'Conditions du nikah : wali, témoins, dot et mariage civil',
    description:
      'Ce qui rend un nikah valide : offre et acceptation, consentement, témoins, le wali chez les malikites et les hanafites, la dot, et le mariage civil en France.',
    published: '2026-11-23',
    updated: '2026-11-23',
  },
  {
    key: 'trazenje',
    locale: 'fr',
    slug: 'trouver-un-epoux-en-islam',
    title: 'Comment trouver un époux ou une épouse en islam',
    description:
      'Ce qui compte chez un futur conjoint, ce que disent les hadiths sur la foi et le caractère, comment faire l’istikhara, et pourquoi l’intention vient d’abord.',
    published: '2026-11-23',
    updated: '2026-11-23',
  },
  {
    key: 'roditelji',
    locale: 'fr',
    slug: 'parents-et-recherche-du-conjoint',
    title: 'Parents : comment aider son enfant à trouver un conjoint',
    description:
      'Pour le père, la mère et le tuteur : être aux côtés de sa fille ou de son fils pendant qu’ils cherchent un conjoint, tout en leur laissant la décision.',
    published: '2026-11-23',
    updated: '2026-11-23',
  },
  {
    key: 'mehr',
    locale: 'fr',
    slug: 'dot-mahr-en-islam',
    title: 'La dot (mahr) en islam : obligation, montant et modération',
    description:
      'La dot (mahr) en islam : à qui elle appartient, dot immédiate ou différée, le minimum selon les écoles, et pourquoi la sunna invite à la modération.',
    published: '2026-11-23',
    updated: '2026-11-23',
  },
  {
    key: 'provjera',
    locale: 'fr',
    slug: 'verification-du-profil',
    title: 'Vérification du profil : comment Niyyah s’assure qu’un membre est réel',
    description:
      'Ce qui est vérifié à l’inscription sur Niyyah : un selfie de trois secondes, la comparaison avec tes photos, le sens de « vérifié » et qui voit tes photos.',
    published: '2026-11-23',
    updated: '2026-11-23',
    aboutApp: true,
  },
  {
    key: 'porodica',
    locale: 'fr',
    slug: 'famille-et-mahram-dans-l-application',
    title: 'La famille dans la conversation : le mahram dans l’application',
    description:
      'Comment une sœur invite un mahram dans Niyyah, comment son identité est vérifiée, ce qu’il voit et décide, et comment les familles sont mises en relation.',
    published: '2026-11-23',
    updated: '2026-11-23',
    aboutApp: true,
  },
  {
    key: 'izbor',
    locale: 'fr',
    slug: 'choisir-une-application-de-mariage-musulman',
    title: 'Choisir une application de mariage musulman : dix points à vérifier',
    description:
      'Que vérifier dans une application de mariage musulman : qui peut t’écrire, la place de la famille, la vérification, tes photos, le paiement et tes données.',
    published: '2026-11-23',
    updated: '2026-11-23',
    aboutApp: true,
  },
  {
    key: 'mahrem',
    locale: 'ms',
    slug: 'siapa-mahram',
    title: 'Siapa mahram dan apakah peranannya ketika mencari jodoh',
    description:
      'Siapa mahram bagi seorang perempuan, bezanya dengan wali, dan bagaimana keluarga boleh berada di sisinya ketika dia berkenalan dengan bakal suami.',
    published: '2026-11-23',
    updated: '2026-11-23',
  },
  {
    key: 'halal',
    locale: 'ms',
    slug: 'aplikasi-cari-jodoh-halal',
    title: 'Adakah halal mencari jodoh melalui aplikasi?',
    description:
      'Apa yang Islam tuntut ketika berkenalan untuk berkahwin, di mana aplikasi temu janji tersasar, dan apa yang mesti ada supaya ta\'aruf kekal dalam batas.',
    published: '2026-11-23',
    updated: '2026-11-23',
  },
  {
    key: 'pitanja',
    locale: 'ms',
    slug: 'soalan-sebelum-berkahwin',
    title: 'Soalan sebelum berkahwin: apa yang perlu ditanya sebelum akad nikah',
    description:
      'Soalan tentang agama, anak, tempat tinggal, wang dan keluarga yang patut ditanya sebelum akad nikah, dan cara bertanya tanpa menjadikannya temu duga.',
    published: '2026-11-23',
    updated: '2026-11-23',
  },
  {
    key: 'nikah',
    locale: 'ms',
    slug: 'rukun-nikah',
    title: 'Rukun nikah dan syarat sah nikah dalam Islam',
    description:
      'Lima rukun nikah dalam mazhab Syafie, wali dan wali hakim, saksi, mas kahwin, perkara sunnah, dan proses nikah di Malaysia dari kursus pra-perkahwinan.',
    published: '2026-11-23',
    updated: '2026-11-23',
  },
  {
    key: 'trazenje',
    locale: 'ms',
    slug: 'cara-mencari-jodoh-dalam-islam',
    title: 'Cara mencari jodoh dalam Islam: niat, agama, akhlak dan istikharah',
    description:
      'Bermula dengan niat, melihat agama dan akhlak, sekufu, di mana mencari, solat istikharah dan doa untuk jodoh yang baik: panduan mencari jodoh dalam Islam.',
    published: '2026-11-23',
    updated: '2026-11-23',
  },
  {
    key: 'roditelji',
    locale: 'ms',
    slug: 'ibu-bapa-dan-mencari-jodoh',
    title: 'Ibu bapa dan anak yang mencari jodoh: berdiri di sisi, bukan di atas',
    description:
      'Untuk bapa, ibu dan penjaga: cara menyokong anak perempuan atau lelaki yang mencari jodoh, sementara keputusan tetap milik mereka.',
    published: '2026-11-23',
    updated: '2026-11-23',
  },
  {
    key: 'mehr',
    locale: 'ms',
    slug: 'mas-kahwin',
    title: 'Mas kahwin dalam Islam: hukum, kadar, beza dengan hantaran',
    description:
      'Apa itu mas kahwin dalam Islam: hukum, milik siapa, kadar, tunai atau berhutang, bezanya dengan hantaran, dan cara ia disebut ketika akad nikah.',
    published: '2026-11-23',
    updated: '2026-11-30',
  },
  {
    key: 'provjera',
    locale: 'ms',
    slug: 'pengesahan-profil',
    title: 'Pengesahan profil: bagaimana Niyyah memastikan ahli itu benar',
    description:
      'Apa yang disemak apabila seseorang menyertai Niyyah: swafoto tiga saat, perbandingan dengan gambar, maksud lencana disahkan dan siapa melihat gambar kamu.',
    published: '2026-11-23',
    updated: '2026-11-23',
    aboutApp: true,
  },
  {
    key: 'porodica',
    locale: 'ms',
    slug: 'keluarga-dan-mahram-dalam-aplikasi',
    title: 'Keluarga dalam perbualan: bagaimana mahram mengikuti ta\'aruf dalam aplikasi',
    description:
      'Cara Muslimah di Niyyah menjemput bapa, saudara lelaki atau penjaga, apa yang mahram lihat dan luluskan, mengapa dia tidak menulis tanpa izin.',
    published: '2026-11-23',
    updated: '2026-11-23',
    aboutApp: true,
  },
  {
    key: 'izbor',
    locale: 'ms',
    slug: 'cara-memilih-aplikasi-perkahwinan',
    title: 'Cara memilih aplikasi perkahwinan Muslim: sepuluh perkara untuk disemak',
    description:
      'Apa yang perlu dilihat pada aplikasi perkahwinan Muslim: siapa boleh menghantar mesej, keluarga, pengesahan profil, gambar, laporan, bayaran dan data.',
    published: '2026-11-23',
    updated: '2026-11-23',
    aboutApp: true,
  },
  {
    key: 'mahrem',
    locale: 'ar',
    slug: 'man-huwa-al-mahram',
    title: 'من هم محارم المرأة؟ المحرم والوليّ ودوره عند البحث عن شريك الحياة',
    description:
      'محارم المرأة بالنسب والمصاهرة والرضاع، وهل الخاطب أو زوج الأخت محرم، والفرق بين المحرم والوليّ، وكيف يبقى الأهل حاضرين في التعارف.',
    published: '2026-11-23',
    updated: '2026-11-29',
  },
  {
    key: 'halal',
    locale: 'ar',
    slug: 'hal-tatbiqat-al-zawaj-halal',
    title: 'هل التعارف عبر تطبيقات الزواج حلال؟ حكم التعارف قبل الزواج',
    description:
      'حكم التعارف قبل الزواج عبر تطبيق، والفرق بين التعارف والخطبة، والكلام مع الخاطب، وما يجب أن يتوفر ليبقى التعارف في حدود الشرع.',
    published: '2026-11-23',
    updated: '2026-11-29',
  },
  {
    key: 'pitanja',
    locale: 'ar',
    slug: 'asila-qabl-al-zawaj',
    title: 'أسئلة قبل الزواج: ماذا تسأل الخاطب أو المخطوبة قبل أن تقول «نعم»',
    description:
      'أسئلة عن الدين والأولاد والسكن والمال والعائلة قبل عقد النكاح، وما يُسأل في الرؤية الشرعية، والفحص الطبي، وكيف تسأل دون استجواب.',
    published: '2026-11-23',
    updated: '2026-11-29',
  },
  {
    key: 'nikah',
    locale: 'ar',
    slug: 'shurut-aqd-al-nikah',
    title: 'شروط عقد النكاح وأركانه: الوليّ والشهود والمهر وكتب الكتاب',
    description:
      'الإيجاب والقبول، ورضا المرأة، والشهود، والوليّ، والمهر عند المذاهب الأربعة، والفرق بين الخطبة والعقد، والعقد عبر الإنترنت، والتوثيق.',
    published: '2026-11-23',
    updated: '2026-11-29',
  },
  {
    key: 'trazenje',
    locale: 'ar',
    slug: 'ikhtiyar-al-zawj-fi-al-islam',
    title: 'كيف تختار شريك الحياة في الإسلام: الدين والخلق والكفاءة والاستخارة',
    description:
      'النية، وصفات الزوج الصالح والزوجة الصالحة، والكفاءة، وعرض الزواج على رجل صالح، وصلاة الاستخارة ودعاؤها: توجيه الإسلام لمن يبحث عن شريك.',
    published: '2026-11-23',
    updated: '2026-11-29',
  },
  {
    key: 'roditelji',
    locale: 'ar',
    slug: 'dawr-al-walidayn-fi-al-zawaj',
    title: 'دور الوالدين في زواج الأبناء: النصيحة والوليّ ورفض الخاطب',
    description:
      'للآباء والأمهات: القرار لأبنائكم ودوركم النصيحة والحماية والدعاء. متى يُرفض الخاطب، والسؤال عنه دون غيبة، وكيف يكون المحرم إلى جانب ابنتكم.',
    published: '2026-11-23',
    updated: '2026-11-29',
  },
  {
    key: 'mehr',
    locale: 'ar',
    slug: 'al-mahr-fi-al-islam',
    title: 'المهر في الإسلام: أحكامه ومقداره والمقدَّم والمؤخَّر',
    description:
      'ما المهر ولمن هو، والمقدَّم والمؤخَّر ومتى يُستحق، وحدّه الأدنى عند المذاهب، والمهر في الخلع، ولماذا تدعو السنّة إلى التيسير.',
    published: '2026-11-23',
    updated: '2026-11-29',
  },
  {
    key: 'provjera',
    locale: 'ar',
    slug: 'tawthiq-al-malaf',
    title: 'توثيق الملف الشخصي: كيف يتحقق Niyyah من أن العضو حقيقي',
    description:
      'كيف يجري التحقق من الوجه في Niyyah، ومتى يقرر فيه إنسان، وماذا يحدث للصورة الذاتية، ومن يرى صورك، وما الذي لا تعنيه شارة التوثيق.',
    published: '2026-11-23',
    updated: '2026-11-23',
    aboutApp: true,
  },
  {
    key: 'porodica',
    locale: 'ar',
    slug: 'al-mahram-fi-al-tatbiq',
    title: 'العائلة في المحادثة: كيف يتابع المحرم داخل التطبيق',
    description:
      'كيف تدعو الأخت محرمها في Niyyah، وكيف يُتحقق من هويته، وما يراه في بوابة المحرم وما يقرره، وكيف تتعارف العائلتان بعد ذلك.',
    published: '2026-11-23',
    updated: '2026-11-23',
    aboutApp: true,
  },
  {
    key: 'izbor',
    locale: 'ar',
    slug: 'kayfa-takhtar-tatbiq-zawaj',
    title: 'كيف تختار تطبيق زواج إسلامي: عشرة أمور تتحقق منها',
    description:
      'ما الذي تنظر إليه في تطبيق الزواج الإسلامي: من يراسلك، وحضور الأهل، والتحقق من الملفات، والصور، والبلاغات، والدفع، وبياناتك.',
    published: '2026-11-23',
    updated: '2026-11-23',
    aboutApp: true,
  },
  {
    key: 'mahrem',
    locale: 'ur',
    slug: 'mahram-kaun-hai',
    title: 'محرم کون ہے اور رشتہ تلاش کرتے وقت اس کا کردار کیا ہے',
    description:
      'عورت کا محرم کون ہوتا ہے، محرم اور ولی میں کیا فرق ہے، اور رشتے کی جان پہچان کے دوران خاندان کیسے ساتھ رہ سکتا ہے، روبرو بھی اور ایپ میں بھی۔',
    published: '2026-11-23',
    updated: '2026-11-23',
  },
  {
    key: 'halal',
    locale: 'ur',
    slug: 'kya-app-se-rishta-dhoondna-halal-hai',
    title: 'کیا ایپ کے ذریعے رشتہ تلاش کرنا حلال ہے؟',
    description:
      'نکاح کی نیت سے جان پہچان میں اسلام کیا چاہتا ہے، ڈیٹنگ ایپس کہاں غلط ہیں، اور فون پر رشتے کی بات حدود میں رکھنے کے لیے کیا ضروری ہے۔',
    published: '2026-11-23',
    updated: '2026-11-23',
  },
  {
    key: 'pitanja',
    locale: 'ur',
    slug: 'shadi-se-pehle-sawalat',
    title: 'شادی سے پہلے کیا سوالات پوچھیں: رشتہ طے کرنے سے پہلے',
    description:
      'دین، بچوں، کہاں رہنا ہے، پیسے اور خاندان کے بارے میں وہ سوال جو نکاح سے پہلے پوچھنے چاہییں، اور انہیں پوچھ گچھ بنائے بغیر کیسے پوچھیں۔',
    published: '2026-11-23',
    updated: '2026-11-23',
  },
  {
    key: 'nikah',
    locale: 'ur',
    slug: 'nikah-ki-sharait',
    title: 'نکاح کی شرائط: ایجاب و قبول، ولی، گواہ، حق مہر اور نکاح نامہ',
    description:
      'نکاح کے درست ہونے کی شرائط: ایجاب و قبول، حنفی مسلک میں ولی، دو گواہ، حق مہر، پاکستان میں نکاح نامہ اور برطانیہ میں قانونی اندراج۔',
    published: '2026-11-23',
    updated: '2026-11-23',
  },
  {
    key: 'trazenje',
    locale: 'ur',
    slug: 'islam-mein-rishta-kaise-dhoondein',
    title: 'اسلام میں رشتہ کیسے ڈھونڈیں: نیت، دین، اخلاق اور استخارہ',
    description:
      'ہونے والے شریکِ حیات میں کیا دیکھیں، احادیث دین اور اخلاق کے بارے میں کیا کہتی ہیں، استخارہ کیسے کریں اور نیت پہلا قدم کیوں ہے۔',
    published: '2026-11-23',
    updated: '2026-11-23',
  },
  {
    key: 'roditelji',
    locale: 'ur',
    slug: 'walidain-aur-rishta',
    title: 'والدین اور رشتہ: بیٹی یا بیٹے کا رشتہ ڈھونڈنے میں کیسے ساتھ دیں',
    description:
      'والد، والدہ اور سرپرست کے لیے: بیٹی یا بیٹا رشتہ ڈھونڈ رہا ہو تو اس کے ساتھ کیسے رہیں، مگر فیصلہ اسی کا رہنے دیں۔ اسلام کا دیا ہوا دائرہ۔',
    published: '2026-11-23',
    updated: '2026-11-23',
  },
  {
    key: 'mehr',
    locale: 'ur',
    slug: 'haq-mehr',
    title: 'حق مہر کیا ہے: کتنا ہو، کب دیا جائے، معجل اور مؤجل',
    description:
      'قرآن و سنت میں حق مہر، یہ کس کا حق ہے، معجل اور مؤجل مہر، حنفی مسلک میں کم از کم مقدار، اعتدال، اور نکاح نامے میں مہر کیسے لکھا جاتا ہے۔',
    published: '2026-11-23',
    updated: '2026-11-23',
  },
  {
    key: 'provjera',
    locale: 'ur',
    slug: 'profile-ki-tasdeeq',
    title: 'پروفائل کی تصدیق: Niyyah کیسے جانچتی ہے کہ رکن اصلی ہے',
    description:
      'Niyyah میں شامل ہوتے وقت کیا جانچا جاتا ہے: تین سیکنڈ کی سیلفی، پروفائل تصاویر سے موازنہ، تصدیق شدہ نشان کا مطلب، اور آپ کی تصاویر کون دیکھتا ہے۔',
    published: '2026-11-23',
    updated: '2026-11-23',
    aboutApp: true,
  },
  {
    key: 'porodica',
    locale: 'ur',
    slug: 'app-mein-mahram-aur-khandan',
    title: 'گفتگو میں خاندان: ایپ میں محرم کیسے ساتھ رہتا ہے',
    description:
      'Niyyah میں بہن والد، بھائی یا سرپرست کو کیسے دعوت دیتی ہے، محرم کیا دیکھتا اور منظور کرتا ہے، وہ اجازت کے بغیر کیوں نہیں لکھتا، اور خاندان کیسے ملتے ہیں۔',
    published: '2026-11-23',
    updated: '2026-11-23',
    aboutApp: true,
  },
  {
    key: 'izbor',
    locale: 'ur',
    slug: 'muslim-rishta-app-kaise-chunein',
    title: 'مسلم رشتہ ایپ کیسے چنیں: دس باتیں جو جانچنی چاہییں',
    description:
      'مسلم رشتہ ایپ میں کیا دیکھیں: کون پیغام بھیج سکتا ہے، کیا خاندان شامل ہو سکتا ہے، تصدیق، تصاویر کی پرائیویسی، شکایات، قیمت اور آپ کا ڈیٹا۔',
    published: '2026-11-23',
    updated: '2026-11-23',
    aboutApp: true,
  },
  // ── en, 29.11.2026 (prijevod vodiča koji su bili samo na bs) ──
  {
    key: 'upoznavanje',
    locale: 'en',
    slug: 'meeting-muslims-for-marriage',
    title: 'Meeting Muslims for marriage in the UK, US and diaspora: where to look',
    description:
      'Meeting Muslims for marriage in the UK, US and abroad: Facebook groups, matchmakers or an app, what to ask early, and how your family can stay beside you.',
    published: '2026-11-29',
    updated: '2026-11-29',
    aboutApp: true,
  },
  {
    key: 'prvi-susret',
    locale: 'en',
    slug: 'first-meeting-before-marriage',
    title: 'The first meeting before marriage in Islam: with family, within limits',
    description:
      'The first meeting before marriage in Islam: why seeing each other is sunnah, how to arrange it with a mahram and without being alone, what to ask and watch.',
    published: '2026-11-29',
    updated: '2026-11-29',
  },
  {
    key: 'dopisivanje',
    locale: 'en',
    slug: 'talking-before-marriage-in-islam',
    title: 'Talking before marriage in Islam: what is halal and where the line is',
    description:
      'Talking and texting before marriage in Islam: the purpose of marriage, a respectful tone, no sweet talk, family beside you, and moving from messages to families.',
    published: '2026-11-29',
    updated: '2026-11-29',
  },
  {
    key: 'nakon-razvoda',
    locale: 'en',
    slug: 'remarriage-after-divorce-in-islam',
    title: 'Remarriage after divorce in Islam: without shame, with honesty and family',
    description:
      "Remarriage after divorce in Islam: examples from the seerah, iddah in the Qur'an, children from a previous marriage, when to tell a future spouse, and family.",
    published: '2026-11-29',
    updated: '2026-11-29',
  },
  {
    key: 'prevare',
    locale: 'en',
    slug: 'muslim-marriage-scams-and-fake-profiles',
    title: 'Fake profiles and marriage scams online: how to spot a scammer',
    description:
      'How to spot a fake profile or scam when looking for marriage online: requests for money, urgency, avoiding video and family. What never to send and what to do.',
    published: '2026-11-29',
    updated: '2026-11-29',
    aboutApp: true,
  },
  {
    key: 'profil',
    locale: 'en',
    slug: 'how-to-write-a-muslim-marriage-profile',
    title: 'How to write a Muslim marriage profile: what to say and what to avoid',
    description:
      'How to write a Muslim marriage profile: honest photos, a short bio, clarity on prayer, children, moving and a previous marriage, and what to leave out.',
    published: '2026-11-29',
    updated: '2026-11-29',
    aboutApp: true,
  },
  {
    key: 'dijaspora',
    locale: 'en',
    slug: 'muslim-marriage-in-germany-and-austria',
    title: 'Meeting Muslims for marriage in Germany and Austria: a spouse abroad',
    description:
      'Finding a Muslim spouse in Germany, Austria and Switzerland: where to look, what to ask before marriage, nikah and civil marriage, and how to involve family.',
    published: '2026-11-29',
    updated: '2026-11-29',
    aboutApp: true,
  },
  // ── de, 29.11.2026 (prijevod vodiča koji su bili samo na bs) ──
  {
    key: 'upoznavanje',
    locale: 'de',
    slug: 'muslimische-partnersuche-fuer-die-ehe',
    title: 'Muslimische Partnersuche für die Ehe: wo suchen und worauf achten',
    description:
      'Muslimische Partnersuche zum Heiraten: Gruppen, Anzeigen oder App, was man früh fragen sollte und wie die Familie zwischen hier und Herkunftsland dabei ist.',
    published: '2026-11-29',
    updated: '2026-11-29',
    aboutApp: true,
  },
  {
    key: 'prvi-susret',
    locale: 'de',
    slug: 'erstes-treffen-vor-der-ehe',
    title: 'Das erste Treffen vor der Ehe: mit der Familie und in den Grenzen',
    description:
      'Das erste Treffen vor der Ehe im Islam: warum das Sehen Sunna ist, wie man es mit Mahram und ohne Alleinsein gestaltet, was absprechen, fragen und beachten.',
    published: '2026-11-29',
    updated: '2026-11-29',
  },
  {
    key: 'dopisivanje',
    locale: 'de',
    slug: 'chatten-vor-der-ehe-im-islam',
    title: 'Chatten vor der Ehe im Islam: was halal ist und wo die Grenze liegt',
    description:
      'Schreiben vor der Ehe im Islam: Zweck Ehe, ernster Ton, kein Umwerben, die Familie weiß Bescheid, und wie aus Nachrichten ein Familientreffen wird.',
    published: '2026-11-29',
    updated: '2026-11-29',
  },
  {
    key: 'nakon-razvoda',
    locale: 'de',
    slug: 'wieder-heiraten-nach-scheidung-im-islam',
    title: 'Wieder heiraten nach der Scheidung im Islam: ohne Scham, mit Ehrlichkeit',
    description:
      'Wieder heiraten nach der Scheidung im Islam: Beispiele aus der Sira, die Iddah nach dem Koran, Kinder aus der früheren Ehe und wann man es dem Partner sagt.',
    published: '2026-11-29',
    updated: '2026-11-29',
  },
  {
    key: 'prevare',
    locale: 'de',
    slug: 'fake-profile-und-love-scam',
    title: 'Fake-Profile und Love Scamming erkennen: Betrug bei der Partnersuche',
    description:
      'Fake-Profile und Love Scam bei der Partnersuche im Internet erkennen: Bitte um Geld, Zeitdruck, kein Video, keine Familie. Was du nie schickst und was du tust.',
    published: '2026-11-29',
    updated: '2026-11-29',
    aboutApp: true,
  },
  {
    key: 'profil',
    locale: 'de',
    slug: 'heiratsprofil-schreiben',
    title: 'Heiratsprofil schreiben: was du über dich schreibst und was du vermeidest',
    description:
      'Ein Profil für die Ehe schreiben: ehrliche Fotos, kurzer Text, klar zu Gebet, Kindern, Umzug und früherer Ehe. Was über dich hineingehört und was nicht.',
    published: '2026-11-29',
    updated: '2026-11-29',
    aboutApp: true,
  },
  {
    key: 'dijaspora',
    locale: 'de',
    slug: 'muslime-kennenlernen-in-deutschland-und-oesterreich',
    title: 'Muslime kennenlernen in Deutschland und Österreich: heiraten zwischen zwei Welten',
    description:
      'Muslime zum Heiraten kennenlernen in Deutschland, Österreich und der Schweiz: wo suchen, was fragen, Nikah und Standesamt, und die Familie im Herkunftsland.',
    published: '2026-11-29',
    updated: '2026-11-29',
    aboutApp: true,
  },
  // ── tr, 29.11.2026 (prijevod vodiča koji su bili samo na bs) ──
  {
    key: 'upoznavanje',
    locale: 'tr',
    slug: 'evlilik-icin-tanisma',
    title: 'Evlilik için tanışma: Türkiye\'de ve gurbette eş nerede aranır',
    description:
      'Evlilik için tanışma Türkiye\'de ve gurbette: gruplar, evlilik siteleri ya da uygulama, erken neler sorulur ve aile bu yolda nasıl yanında olabilir.',
    published: '2026-11-29',
    updated: '2026-11-29',
    aboutApp: true,
  },
  {
    key: 'dopisivanje',
    locale: 'tr',
    slug: 'evlilik-oncesi-mesajlasma',
    title: 'Evlilik öncesi mesajlaşma: İslam\'da sınır nerede',
    description:
      'Evlenmeden önce mesajlaşmak caiz mi: amaç evlilik, edepli üslup, kur yapmadan, aile haberdar, ve yazışmadan ailelerin tanışmasına nasıl geçilir.',
    published: '2026-11-29',
    updated: '2026-11-29',
  },
  {
    key: 'nakon-razvoda',
    locale: 'tr',
    slug: 'bosandiktan-sonra-evlilik',
    title: 'Boşandıktan sonra evlilik: İslam\'da utanmadan, dürüstçe ve aileyle',
    description:
      'Boşandıktan sonra yeniden evlenmek: siyerden örnekler, Kur\'an\'a göre iddet, önceki evlilikten çocuklar, müstakbel eşe ne zaman söylenir, aile nasıl dahil edilir.',
    published: '2026-11-29',
    updated: '2026-11-29',
  },
  {
    key: 'prevare',
    locale: 'tr',
    slug: 'sahte-profil-ve-evlilik-dolandiriciligi',
    title: 'Sahte profiller ve evlilik vaadiyle dolandırıcılık: nasıl anlaşılır',
    description:
      'İnternette sahte profil ve evlilik vaadiyle dolandırıcılık nasıl anlaşılır: para istemek, acele, kameradan ve aileden kaçmak. Ne asla gönderilmez, ne yapılır.',
    published: '2026-11-29',
    updated: '2026-11-29',
    aboutApp: true,
  },
  {
    key: 'profil',
    locale: 'tr',
    slug: 'evlilik-profili-nasil-yazilir',
    title: 'Evlilik profili nasıl yazılır: kendini anlatmak ve kaçınılacaklar',
    description:
      'Evlilik profili nasıl yazılır: dürüst fotoğraflar, kısa bir tanıtım, namaz, çocuk, taşınma ve önceki evlilik hakkında açıklık. Neler yazılır, nelerden kaçınılır.',
    published: '2026-11-29',
    updated: '2026-11-29',
    aboutApp: true,
  },
  {
    key: 'dijaspora',
    locale: 'tr',
    slug: 'almanya-ve-avusturyada-evlilik-icin-tanisma',
    title: 'Almanya ve Avusturya\'da evlilik için tanışma: gurbette Müslüman eş',
    description:
      'Almanya, Avusturya ve İsviçre\'deki Türkler ve Müslümanlar için evlilik: nerede aranır, neler sorulur, dini ve resmi nikâh, ve Türkiye\'deki aile nasıl dahil olur.',
    published: '2026-11-29',
    updated: '2026-11-29',
    aboutApp: true,
  },
  // ── ar, 29.11.2026 (prijevod vodiča koji su bili samo na bs) ──
  {
    key: 'upoznavanje',
    locale: 'ar',
    slug: 'al-taaruf-bi-hadaf-al-zawaj',
    title: 'التعارف بهدف الزواج في الخليج والغربة: أين تبحث وما الذي تنتبه إليه',
    description:
      'التعارف بهدف الزواج اليوم: مجموعات فيسبوك والخطّابات ومواقع الزواج أم تطبيق، وما تسأل عنه مبكرًا، وكيف يبقى الأهل إلى جانبك.',
    published: '2026-11-29',
    updated: '2026-11-29',
    aboutApp: true,
  },
  {
    key: 'prvi-susret',
    locale: 'ar',
    slug: 'al-ruya-al-shariyya',
    title: 'الرؤية الشرعية: كيف يكون اللقاء الأول قبل الزواج بحضور الأهل',
    description:
      'الرؤية الشرعية سنّة: كيف يُرتَّب اللقاء الأول بين الخاطب والمخطوبة بحضور المحرم وبلا خلوة، وما يُتفق عليه، وما يُسأل عنه ويُنظر إليه.',
    published: '2026-11-29',
    updated: '2026-11-29',
  },
  {
    key: 'dopisivanje',
    locale: 'ar',
    slug: 'al-murasala-qabl-al-zawaj',
    title: 'حكم المراسلة مع الخاطب قبل الزواج: أين الحدود',
    description:
      'الكلام والمراسلة قبل الزواج في حدود الشرع: الغاية هي الزواج، ونبرة جادة بلا غزل، والأهل على علم، ومن الرسائل إلى لقاء العائلتين.',
    published: '2026-11-29',
    updated: '2026-11-29',
  },
  {
    key: 'nakon-razvoda',
    locale: 'ar',
    slug: 'al-zawaj-baad-al-talaq',
    title: 'الزواج بعد الطلاق في الإسلام: بلا خجل، بصدق وبحضور الأهل',
    description:
      'الزواج بعد الطلاق: أمثلة من السيرة، والعدّة في القرآن، والأولاد من الزواج السابق، ومتى تخبر الطرف الآخر، وكيف تُشرك أهلك.',
    published: '2026-11-29',
    updated: '2026-11-29',
  },
  {
    key: 'prevare',
    locale: 'ar',
    slug: 'al-hisabat-al-wahmiya-wa-al-ihtiyal',
    title: 'الحسابات الوهمية والاحتيال في مواقع الزواج: كيف تكشف المحتال',
    description:
      'كيف تكشف الحساب الوهمي والاحتيال في التعارف عبر الإنترنت: طلب المال، والاستعجال، والهروب من الفيديو والأهل. وما لا ترسله أبدًا.',
    published: '2026-11-29',
    updated: '2026-11-29',
    aboutApp: true,
  },
  {
    key: 'profil',
    locale: 'ar',
    slug: 'kayfa-taktub-malaf-al-zawaj',
    title: 'كيف تكتب ملفك الشخصي للزواج: ماذا تكتب عن نفسك وما الذي تتجنبه',
    description:
      'كيف تكتب ملف الزواج: صور صادقة، ونبذة قصيرة، ووضوح في الصلاة والأولاد والانتقال والزواج السابق، وما الذي تتجنبه في النبذة.',
    published: '2026-11-29',
    updated: '2026-11-29',
    aboutApp: true,
  },
  {
    key: 'dijaspora',
    locale: 'ar',
    slug: 'al-zawaj-fi-almaniya-wa-al-nimsa',
    title: 'الزواج للمسلمين في ألمانيا والنمسا: البحث عن شريك الحياة في الغربة',
    description:
      'للمسلمين العرب في ألمانيا والنمسا وسويسرا: أين تبحث عن شريك الحياة، وما تسأل عنه، وعقد النكاح والزواج المدني، وكيف تُشرك أهلك.',
    published: '2026-11-29',
    updated: '2026-11-29',
    aboutApp: true,
  },
  // ── id, 29.11.2026 (prijevod vodiča koji su bili samo na bs) ──
  {
    key: 'upoznavanje',
    locale: 'id',
    slug: 'cari-jodoh-untuk-menikah',
    title: 'Cari jodoh untuk menikah di Indonesia dan perantauan: di mana mencari, apa yang dijaga',
    description:
      'Cari jodoh Muslim untuk menikah di Indonesia dan perantauan: grup, biro jodoh, atau aplikasi, apa yang ditanyakan sejak awal, dan peran keluarga.',
    published: '2026-11-29',
    updated: '2026-11-29',
    aboutApp: true,
  },
  {
    key: 'prvi-susret',
    locale: 'id',
    slug: 'nazhar-pertemuan-pertama-sebelum-menikah',
    title: 'Nazhar: pertemuan pertama sebelum menikah, bersama keluarga dan dalam batas',
    description:
      'Nazhar dalam ta\'aruf: mengapa melihat calon pasangan itu sunnah, cara mengaturnya bersama mahram tanpa khalwat, dan apa yang ditanyakan dan diperhatikan.',
    published: '2026-11-29',
    updated: '2026-11-29',
  },
  {
    key: 'dopisivanje',
    locale: 'id',
    slug: 'hukum-chatting-sebelum-menikah',
    title: 'Hukum chatting dengan calon sebelum menikah: apa yang boleh dan di mana batasnya',
    description:
      'Chatting sebelum menikah dan batas syariatnya: niat menikah, nada yang sopan, tanpa rayuan, keluarga ikut tahu, dan cara melangkah dari pesan ke pertemuan keluarga.',
    published: '2026-11-29',
    updated: '2026-11-29',
  },
  {
    key: 'nakon-razvoda',
    locale: 'id',
    slug: 'menikah-lagi-setelah-cerai',
    title: 'Menikah lagi setelah cerai dalam Islam: tanpa malu, dengan jujur dan bersama keluarga',
    description:
      'Menikah lagi setelah cerai: teladan dari sirah, masa iddah menurut Al-Qur\'an, anak dari pernikahan sebelumnya, kapan memberi tahu calon, dan peran keluarga.',
    published: '2026-11-29',
    updated: '2026-11-29',
  },
  {
    key: 'prevare',
    locale: 'id',
    slug: 'penipuan-taaruf-online',
    title: 'Profil palsu dan penipuan ta\'aruf online: cara mengenali penipu',
    description:
      'Cara mengenali profil palsu dan love scam saat ta\'aruf online: minta uang, terburu-buru, menghindari video dan keluarga. Apa yang tak boleh dikirim dan langkahnya.',
    published: '2026-11-29',
    updated: '2026-11-29',
    aboutApp: true,
  },
  {
    key: 'profil',
    locale: 'id',
    slug: 'cara-menulis-profil-taaruf',
    title: 'Cara menulis profil ta\'aruf: apa yang ditulis tentang diri sendiri dan apa yang dihindari',
    description:
      'Cara menulis profil ta\'aruf: foto yang jujur, deskripsi singkat, jelas soal shalat, anak, pindah, dan pernikahan sebelumnya, serta apa yang sebaiknya dihindari.',
    published: '2026-11-29',
    updated: '2026-11-29',
    aboutApp: true,
  },
  {
    key: 'dijaspora',
    locale: 'id',
    slug: 'cari-jodoh-muslim-di-jerman-dan-austria',
    title: 'Mencari jodoh Muslim di Jerman dan Austria: menikah di perantauan',
    description:
      'Cari jodoh untuk Muslim Indonesia di Jerman dan Austria: di mana mencari, pertanyaan sebelum menikah, nikah agama dan Standesamt, dan cara melibatkan keluarga.',
    published: '2026-11-29',
    updated: '2026-11-29',
    aboutApp: true,
  },
  // ── ms, 29.11.2026 (prijevod vodiča koji su bili samo na bs) ──
  {
    key: 'upoznavanje',
    locale: 'ms',
    slug: 'cari-jodoh-untuk-berkahwin',
    title: 'Mencari jodoh untuk berkahwin: di mana mencari dan apa yang perlu diberi perhatian',
    description:
      'Cari jodoh untuk berkahwin di Malaysia, Singapura, Brunei dan perantauan: kumpulan Facebook, iklan atau aplikasi, soalan awal, dan keluarga di sisi kamu.',
    published: '2026-11-29',
    updated: '2026-11-29',
    aboutApp: true,
  },
  {
    key: 'prvi-susret',
    locale: 'ms',
    slug: 'pertemuan-pertama-sebelum-nikah',
    title: 'Pertemuan pertama sebelum nikah: cara mengaturnya bersama keluarga dan dalam batas',
    description:
      'Pertemuan pertama sebelum nikah dalam Islam: mengapa melihat bakal pasangan itu sunnah, tanpa khalwat, bersama mahram, apa yang dipersetujui dan diperhatikan.',
    published: '2026-11-29',
    updated: '2026-11-29',
  },
  {
    key: 'dopisivanje',
    locale: 'ms',
    slug: 'berbalas-mesej-sebelum-kahwin',
    title: 'Berbalas mesej sebelum kahwin: apa yang halal dan di mana batasnya',
    description:
      'Chatting dan berbalas mesej sebelum kahwin: niat berkahwin, nada yang sopan, tanpa rayuan, keluarga tahu, dan cara beralih daripada mesej kepada keluarga.',
    published: '2026-11-29',
    updated: '2026-11-29',
  },
  {
    key: 'nakon-razvoda',
    locale: 'ms',
    slug: 'berkahwin-semula-selepas-bercerai',
    title: 'Berkahwin semula selepas bercerai dalam Islam: tanpa malu, dengan jujur dan bersama keluarga',
    description:
      'Berkahwin semula selepas bercerai: contoh daripada sirah, iddah menurut Al-Quran, anak daripada perkahwinan terdahulu, bila memberitahu, dan peranan keluarga.',
    published: '2026-11-29',
    updated: '2026-11-29',
  },
  {
    key: 'prevare',
    locale: 'ms',
    slug: 'profil-palsu-dan-scam-cinta',
    title: 'Profil palsu dan scam cinta: cara mengenal pasti penipu ketika mencari jodoh',
    description:
      'Cara mengenal profil palsu dan scam cinta ketika mencari jodoh di internet: minta wang, desakan, lari dari video dan keluarga. Apa yang jangan dihantar.',
    published: '2026-11-29',
    updated: '2026-11-29',
    aboutApp: true,
  },
  {
    key: 'profil',
    locale: 'ms',
    slug: 'cara-menulis-profil-mencari-jodoh',
    title: 'Cara menulis profil untuk mencari jodoh: apa yang ditulis dan apa yang dielakkan',
    description:
      'Cara menulis profil cari jodoh: gambar yang jujur, penerangan ringkas, jelas tentang solat, anak, berpindah dan perkahwinan terdahulu, dan apa yang dielakkan.',
    published: '2026-11-29',
    updated: '2026-11-29',
    aboutApp: true,
  },
  {
    key: 'dijaspora',
    locale: 'ms',
    slug: 'mencari-jodoh-di-jerman-dan-austria',
    title: 'Mencari jodoh Muslim di Jerman dan Austria: berkahwin di perantauan',
    description:
      'Mencari jodoh bagi Muslim Malaysia, Singapura dan Brunei di Jerman dan Austria: di mana mencari, soalan sebelum berkahwin, nikah dan Standesamt, peranan keluarga.',
    published: '2026-11-29',
    updated: '2026-11-29',
    aboutApp: true,
  },
  // ── fr, 29.11.2026 (prijevod vodiča koji su bili samo na bs) ──
  {
    key: 'upoznavanje',
    locale: 'fr',
    slug: 'rencontre-musulmane-pour-le-mariage',
    title: 'Rencontre musulmane pour le mariage : où chercher et à quoi faire attention',
    description:
      'Rencontre musulmane en vue du mariage, en Europe ou au pays : groupes, annonces ou application, quoi demander tôt et comment garder ta famille près de toi.',
    published: '2026-11-29',
    updated: '2026-11-29',
    aboutApp: true,
  },
  {
    key: 'prvi-susret',
    locale: 'fr',
    slug: 'premiere-rencontre-avant-le-mariage',
    title: 'Première rencontre avant le mariage : avec la famille et dans les limites',
    description:
      'Première rencontre avant le mariage en islam : pourquoi se voir est une sunna, l’organiser avec un mahram et sans isolement, quoi convenir et observer.',
    published: '2026-11-29',
    updated: '2026-11-29',
  },
  {
    key: 'dopisivanje',
    locale: 'fr',
    slug: 'discuter-avant-le-mariage-en-islam',
    title: 'Discuter avant le mariage en islam : ce qui est halal et où est la limite',
    description:
      'Discuter avant le mariage dans les limites du halal : le but du mariage, un ton pudique, sans séduction, la famille au courant, puis les familles se parlent.',
    published: '2026-11-29',
    updated: '2026-11-29',
  },
  {
    key: 'nakon-razvoda',
    locale: 'fr',
    slug: 'se-remarier-apres-un-divorce-en-islam',
    title: 'Se remarier après un divorce en islam : sans honte, avec sincérité et la famille',
    description:
      'Se remarier après un divorce en islam : exemples de la sîra, la ‘idda selon le Coran, les enfants d’un premier mariage, quand le dire, la famille.',
    published: '2026-11-29',
    updated: '2026-11-29',
  },
  {
    key: 'prevare',
    locale: 'fr',
    slug: 'faux-profils-et-arnaques-sentimentales',
    title: 'Faux profils et arnaques sentimentales : comment reconnaître un arnaqueur',
    description:
      'Reconnaître un faux profil et une arnaque sentimentale : argent demandé, urgence, fuite de la vidéo et de la famille. Ce qu’il ne faut jamais envoyer.',
    published: '2026-11-29',
    updated: '2026-11-29',
    aboutApp: true,
  },
  {
    key: 'profil',
    locale: 'fr',
    slug: 'ecrire-son-profil-pour-le-mariage',
    title: 'Comment écrire son profil pour le mariage : quoi dire de soi et quoi éviter',
    description:
      'Écrire son profil pour le mariage : photos sincères, courte description, être clair sur la prière, les enfants, le déménagement et un premier mariage.',
    published: '2026-11-29',
    updated: '2026-11-29',
    aboutApp: true,
  },
  {
    key: 'dijaspora',
    locale: 'fr',
    slug: 'rencontre-musulmane-en-allemagne-et-en-autriche',
    title: 'Rencontre musulmane en Allemagne et en Autriche : se marier loin du pays',
    description:
      'Trouver un conjoint musulman en Allemagne, en Autriche ou en Suisse : où chercher, quoi se demander, nikah et mariage civil, et la famille restée au pays.',
    published: '2026-11-29',
    updated: '2026-11-29',
    aboutApp: true,
  },
  // ── ur, 29.11.2026 (prijevod vodiča koji su bili samo na bs) ──
  {
    key: 'upoznavanje',
    locale: 'ur',
    slug: 'online-rishta-pakistan-aur-overseas',
    title: 'آن لائن رشتہ: پاکستان اور بیرونِ ملک رشتہ کہاں ڈھونڈیں اور کن باتوں کا خیال رکھیں',
    description:
      'پاکستان، برطانیہ اور خلیج میں رشتے کی تلاش: فیس بک گروپس، ضرورتِ رشتہ اشتہار یا ایپ، شروع میں کیا پوچھیں اور خاندان کیسے ساتھ رہے۔',
    published: '2026-11-29',
    updated: '2026-11-29',
    aboutApp: true,
  },
  {
    key: 'prvi-susret',
    locale: 'ur',
    slug: 'rishte-se-pehle-pehli-mulaqat',
    title: 'رشتے کی پہلی ملاقات: خاندان کے ساتھ اور حدود میں کیسے ہو',
    description:
      'نکاح سے پہلے پہلی ملاقات: رشتہ دیکھنا سنت کیوں ہے، محرم کے ساتھ اور خلوت کے بغیر اسے کیسے طے کریں، کیا طے کریں، کیا پوچھیں اور کیا دیکھیں۔',
    published: '2026-11-29',
    updated: '2026-11-29',
  },
  {
    key: 'dopisivanje',
    locale: 'ur',
    slug: 'shadi-se-pehle-baat-cheet',
    title: 'شادی سے پہلے بات چیت: کیا جائز ہے اور حد کہاں ہے',
    description:
      'شادی سے پہلے میسجنگ اور حلال حدود: نکاح کا مقصد، مہذب لہجہ، عشق بازی سے پرہیز، خاندان کی موجودگی، اور پیغامات سے خاندانوں کی ملاقات تک۔',
    published: '2026-11-29',
    updated: '2026-11-29',
  },
  {
    key: 'nakon-razvoda',
    locale: 'ur',
    slug: 'talaq-ke-baad-doosri-shadi',
    title: 'طلاق کے بعد دوسری شادی: شرمندگی کے بغیر، سچائی اور خاندان کے ساتھ',
    description:
      'اسلام میں طلاق کے بعد دوسری شادی: سیرت سے مثالیں، قرآن میں عدت، پہلے نکاح سے بچے، ہونے والے شریکِ حیات کو کب بتائیں اور خاندان کو کیسے شامل کریں۔',
    published: '2026-11-29',
    updated: '2026-11-29',
  },
  {
    key: 'prevare',
    locale: 'ur',
    slug: 'jaali-profile-aur-rishta-fraud',
    title: 'جعلی پروفائل اور آن لائن رشتے میں دھوکہ: فراڈ کرنے والے کو کیسے پہچانیں',
    description:
      'آن لائن رشتے میں جعلی پروفائل اور فراڈ کیسے پہچانیں: پیسوں کا مطالبہ، جلد بازی، ویڈیو اور خاندان سے گریز۔ کیا کبھی نہ بھیجیں اور کیا کریں۔',
    published: '2026-11-29',
    updated: '2026-11-29',
    aboutApp: true,
  },
  {
    key: 'profil',
    locale: 'ur',
    slug: 'rishta-profile-kaise-likhein',
    title: 'رشتے کے لیے پروفائل کیسے لکھیں: اپنے بارے میں کیا لکھیں اور کس سے بچیں',
    description:
      'رشتہ پروفائل کیسے لکھیں: سچی تصاویر، مختصر تعارف، نماز، بچوں، منتقلی اور پہلے نکاح کے بارے میں وضاحت۔ کیا لکھیں اور تعارف میں کس سے بچیں۔',
    published: '2026-11-29',
    updated: '2026-11-29',
    aboutApp: true,
  },
  {
    key: 'dijaspora',
    locale: 'ur',
    slug: 'germany-austria-mein-muslim-rishta',
    title: 'جرمنی اور آسٹریا میں مسلم رشتہ: بیرونِ ملک پاکستانیوں کے لیے شادی',
    description:
      'جرمنی، آسٹریا اور سوئٹزرلینڈ میں پاکستانیوں کے لیے رشتہ: کہاں تلاش کریں، شادی سے پہلے کیا پوچھیں، نکاح اور سول میرج، اور خاندان کو کیسے شامل کریں۔',
    published: '2026-11-29',
    updated: '2026-11-29',
    aboutApp: true,
  },
  // ── poređenje s Muzz (vlasnik 11.12.2026: „uradi sve") ──────
  {
    key: 'muzz',
    locale: 'en',
    slug: 'niyyah-vs-muzz',
    title: 'Niyyah vs Muzz: how two Muslim marriage apps differ',
    description:
      'Niyyah or Muzz? An honest comparison: size, family and mahram involvement, verification, photo privacy, pricing without subscription, and languages.',
    published: '2026-12-11',
    updated: '2026-12-11',
    aboutApp: true,
  },
  // ── ruski (14.12.2026) ──────────────────────────────────
  {
    key: 'mahrem',
    locale: 'ru',
    slug: 'kto-takoy-mahram',
    title: 'Кто такой махрам: список, отличие от вали и роль при знакомстве',
    description:
      'Кто является махрамом для женщины, махрам ли двоюродный брат, деверь и жених, чем махрам отличается от вали и зачем он нужен при знакомстве для брака.',
    published: '2026-12-14',
    updated: '2026-12-24',
  },
  {
    key: 'pitanja',
    locale: 'ru',
    slug: 'voprosy-pered-brakom',
    title: 'Вопросы перед браком в исламе: что спросить до никаха',
    description:
      'Список вопросов жениху и невесте до никаха: религия, дети, переезд, деньги, родители и характер. И как спрашивать, чтобы разговор не стал допросом.',
    published: '2026-12-14',
    updated: '2026-12-14',
  },
  {
    key: 'nikah',
    locale: 'ru',
    slug: 'usloviya-nikaha',
    title: 'Условия никаха: вали, свидетели, махр и ЗАГС',
    description:
      'Какие условия нужны для никаха: предложение и согласие, свидетели, вали по мазхабам, махр и чем никах отличается от регистрации в ЗАГСе.',
    published: '2026-12-14',
    updated: '2026-12-24',
  },
  {
    key: 'izbor',
    locale: 'ru',
    slug: 'prilozhenie-dlya-nikaha',
    title: 'Приложение для никаха: как выбрать и найти мужа или жену',
    description:
      'Приложение для никаха на русском: 8 вещей, которые стоит проверить, как начать за пять шагов и что учесть в России, Казахстане и Узбекистане.',
    published: '2026-12-14',
    updated: '2026-12-24',
    aboutApp: true,
  },
  {
    key: 'upoznavanje',
    locale: 'ru',
    slug: 'musulmanskie-znakomstva-dlya-braka',
    title: 'Мусульманские знакомства для брака: где искать и как не ошибиться',
    description:
      'Мусульманские знакомства для никаха: чем они отличаются от обычных, где искать мужа или жену, что спросить в первые дни и как сохранить границы.',
    published: '2026-12-14',
    updated: '2026-12-24',
    aboutApp: true,
  },

  {
    key: 'trazenje',
    locale: 'ru',
    slug: 'kak-nayti-muzha-ili-zhenu-dlya-nikaha',
    title: 'Как найти мужа или жену для никаха: пять шагов',
    description:
      'Как найти мужа или жену для никаха: где искать, как познакомиться с девушкой, что написать первым, о чём спросить и когда подключить семью.',
    published: '2026-12-24',
    updated: '2026-12-24',
  },

  // ── gradovi i ključne riječi (18.12.2026) ───────────────
  {
    key: "grad-cairo",
    locale: 'ar',
    slug: 'zawaj-fi-al-qahira',
    title: "زواج في القاهرة: تطبيق زواج إسلامي للتعارف بنية الزواج",
    description: "تبحث عن زوج أو زوجة في القاهرة؟ أكثر من 790 عضوًا من القاهرة في Niyyah، مع محرم في المحادثة وتحقق من الوجه للرجال ونصائح للقاء الأول الحلال بحضور الأهل.",
    published: '2026-12-18',
    updated: '2026-12-18',
    city: "القاهرة",
  },
  {
    key: "grad-alexandria",
    locale: 'ar',
    slug: 'zawaj-fi-al-iskandariyya',
    title: "زواج في الإسكندرية: تعارف بهدف الزواج بحضور الأهل",
    description: "البحث عن زوج أو زوجة في الإسكندرية دون أن يصبح حديث الحي: أكثر من 160 عضوًا في Niyyah، والموقع الدقيق لا يظهر أبدًا، والمحرم حاضر في المحادثة.",
    published: '2026-12-18',
    updated: '2026-12-18',
    city: "الإسكندرية",
  },
  {
    key: "grad-algiers",
    locale: 'ar',
    slug: 'zawaj-fi-al-jazair-al-asima',
    title: "زواج في الجزائر العاصمة: تطبيق زواج يحترم الخطبة والعائلة",
    description: "تعارف بهدف الزواج في الجزائر العاصمة: أكثر من 90 عضوًا من العاصمة وأكثر من 470 في الجزائر، مع محرم في المحادثة، وتحقق من الوجه، ونصائح للخطبة.",
    published: '2026-12-18',
    updated: '2026-12-18',
    city: "الجزائر العاصمة",
  },
  {
    key: "grad-riyadh",
    locale: 'ar',
    slug: 'zawaj-fi-al-riyadh',
    title: "زواج في الرياض: تطبيق زواج إسلامي مع وليّ الأمر",
    description: "البحث عن زوج أو زوجة في الرياض بطريقة تحترم العادات: وليّ الأمر في المحادثة، وتحقق من الوجه للرجال، وأكثر من 60 عضوًا من الرياض في تطبيق Niyyah.",
    published: '2026-12-18',
    updated: '2026-12-18',
    city: "الرياض",
  },
  {
    key: "grad-dubai",
    locale: 'ar',
    slug: 'zawaj-fi-dubai',
    title: "زواج في دبي: تطبيق زواج للمواطنين والمقيمين",
    description: "تعارف بهدف الزواج في دبي حتى لو كان أهلك في بلد آخر: محرم من أي مكان في المحادثة، وتحقق من الوجه للرجال، وأكثر من 90 عضوًا من دبي في تطبيق Niyyah.",
    published: '2026-12-18',
    updated: '2026-12-18',
    city: "دبي",
  },
  {
    key: "grad-casablanca",
    locale: 'ar',
    slug: 'zawaj-fi-al-dar-al-bayda',
    title: "زواج في الدار البيضاء: تعارف بهدف الزواج والخطبة",
    description: "تبحث عن زوج أو زوجة في الدار البيضاء؟ أكثر من 50 عضوًا من المدينة وأكثر من 200 في المغرب على Niyyah، مع محرم في المحادثة ونصائح للقاء الأول الحلال.",
    published: '2026-12-18',
    updated: '2026-12-18',
    city: "الدار البيضاء",
  },
  {
    key: "grad-sarajevo",
    locale: 'bs',
    slug: 'upoznavanje-za-brak-sarajevo',
    title: "Upoznavanje za brak u Sarajevu: muslimani koji traže nikah",
    description: "Više od 240 članova iz Sarajeva traži brak s nijetom. Kako se u Sarajevu upoznaje uz porodicu, gdje urediti halal susret i kako ostati siguran.",
    published: '2026-12-18',
    updated: '2026-12-18',
    city: "Sarajevo",
  },
  {
    key: "grad-zenica",
    locale: 'bs',
    slug: 'upoznavanje-za-brak-zenica',
    title: "Upoznavanje za brak u Zenici: muslimani koji traže nikah",
    description: "Više od 110 članova iz Zenice traži brak s nijetom. Kako proširiti krug izvan grada, urediti prvi susret uz porodicu i čuvati se lažnih profila.",
    published: '2026-12-18',
    updated: '2026-12-18',
    city: "Zenica",
  },
  {
    key: "grad-tuzla",
    locale: 'bs',
    slug: 'upoznavanje-za-brak-tuzla',
    title: "Upoznavanje za brak u Tuzli: muslimani koji traže nikah",
    description: "Više od 90 članova iz Tuzle traži brak s nijetom. Kako se u tuzlanskom kraju upoznaje uz porodicu i džemat, gdje urediti prvi susret i kako ostati siguran.",
    published: '2026-12-18',
    updated: '2026-12-18',
    city: "Tuzla",
  },
  {
    key: "grad-mostar",
    locale: 'bs',
    slug: 'upoznavanje-za-brak-mostar',
    title: "Upoznavanje za brak u Mostaru: muslimani koji traže nikah",
    description: "Više od 30 članova iz Mostara traži brak s nijetom. Kako u malom krugu upoznati nekoga uz porodicu, urediti halal prvi susret i ostati siguran.",
    published: '2026-12-18',
    updated: '2026-12-18',
    city: "Mostar",
  },
  {
    key: "grad-novi-pazar",
    locale: 'bs',
    slug: 'upoznavanje-za-brak-novi-pazar',
    title: "Upoznavanje za brak u Novom Pazaru: muslimani iz Sandžaka",
    description: "Više od 30 članova iz Novog Pazara traži brak s nijetom. Kako se u Sandžaku upoznaje preko porodice, uz dijasporu i Bosnu, i kako ostati siguran.",
    published: '2026-12-18',
    updated: '2026-12-18',
    city: "Novi Pazar",
  },
  {
    key: "grad-bihac",
    locale: 'bs',
    slug: 'upoznavanje-za-brak-bihac',
    title: "Upoznavanje za brak u Bihaću: muslimani iz Krajine",
    description: "Više od 20 članova iz Bihaća traži brak s nijetom. Kako upoznati nekoga i van ljetne sezone, uz porodicu i dijasporu, i urediti halal prvi susret.",
    published: '2026-12-18',
    updated: '2026-12-18',
    city: "Bihać",
  },
  {
    key: "grad-travnik",
    locale: 'bs',
    slug: 'upoznavanje-za-brak-travnik',
    title: "Upoznavanje za brak u Travniku: muslimani koji traže nikah",
    description: "Više od 20 članova iz Travnika traži brak s nijetom. Kako u malom gradu proširiti krug na srednju Bosnu, uz porodicu, i urediti prvi susret.",
    published: '2026-12-18',
    updated: '2026-12-18',
    city: "Travnik",
  },
  {
    key: "grad-brcko",
    locale: 'bs',
    slug: 'upoznavanje-za-brak-brcko',
    title: "Upoznavanje za brak u Brčkom: muslimani koji traže nikah",
    description: "Više od 20 članova iz Brčkog traži brak s nijetom. Kako u miješanom gradu naći nekoga ko traži nikah, uz porodicu, i urediti halal prvi susret.",
    published: '2026-12-18',
    updated: '2026-12-18',
    city: "Brčko",
  },
  {
    key: "grad-bec",
    locale: 'bs',
    slug: 'upoznavanje-za-brak-bec',
    title: "Upoznavanje za brak u Beču: Bošnjaci i muslimani u dijaspori",
    description: "Više od 20 članova iz Beča i 60 iz Austrije traži brak s nijetom. Kako se u Beču upoznaje uz džemat i porodicu, i kako ostati siguran u velikom gradu.",
    published: '2026-12-18',
    updated: '2026-12-18',
    city: "Beč",
  },
  {
    key: "grad-minhen",
    locale: 'bs',
    slug: 'upoznavanje-za-brak-minhen',
    title: "Upoznavanje za brak u Minhenu: Bošnjaci i muslimani u dijaspori",
    description: "Više od 20 članova iz Minhena i 160 iz Njemačke traži brak s nijetom. Kako naći vremena i nekoga istih vrijednosti, uz porodicu, i urediti prvi susret.",
    published: '2026-12-18',
    updated: '2026-12-18',
    city: "Minhen",
  },
  {
    key: "grad-ljubljana",
    locale: 'bs',
    slug: 'upoznavanje-za-brak-ljubljana',
    title: "Upoznavanje za brak u Ljubljani: muslimani u Sloveniji",
    description: "Više od 20 članova iz Ljubljane i 80 iz Slovenije traži brak s nijetom. Kako u maloj zajednici upoznati nekoga uz porodicu, i ostati siguran.",
    published: '2026-12-18',
    updated: '2026-12-18',
    city: "Ljubljana",
  },
  {
    key: "kw-muslim-marriage-app",
    locale: 'en',
    slug: 'muslim-marriage-app',
    title: "Muslim marriage app: what a halal marriage app should do",
    description: "What a Muslim marriage app should do: intention, mahram in the chat, face check, privacy and real moderators. How Niyyah does it and who it is made for.",
    published: '2026-12-18',
    updated: '2026-12-18',
    aboutApp: true,
  },
  {
    key: "grad-jakarta",
    locale: 'id',
    slug: 'cari-jodoh-muslim-jakarta',
    title: "Cari jodoh muslim di Jakarta: taaruf untuk yang ingin menikah",
    description: "Cari istri atau suami di Jakarta dengan niat menikah: lebih dari 490 anggota Niyyah dari Jakarta, pertemuan pertama yang halal, mahram, dan tips keamanan.",
    published: '2026-12-18',
    updated: '2026-12-18',
    city: "Jakarta",
  },
  {
    key: "grad-surabaya",
    locale: 'id',
    slug: 'cari-jodoh-muslim-surabaya',
    title: "Cari jodoh muslim di Surabaya: aplikasi taaruf untuk menikah",
    description: "Taaruf di Surabaya bersama keluarga: lebih dari 150 anggota Niyyah dari Surabaya, cara orang Jawa Timur mencari jodoh, pertemuan halal, dan keamanan.",
    published: '2026-12-18',
    updated: '2026-12-18',
    city: "Surabaya",
  },
  {
    key: "grad-bandung",
    locale: 'id',
    slug: 'cari-jodoh-muslim-bandung',
    title: "Cari jodoh muslim di Bandung: taaruf dengan niat menikah",
    description: "Cari istri atau suami di Bandung lewat aplikasi taaruf: lebih dari 140 anggota Niyyah dari Bandung, peran keluarga, pertemuan pertama yang halal.",
    published: '2026-12-18',
    updated: '2026-12-18',
    city: "Bandung",
  },
  {
    key: "grad-medan",
    locale: 'id',
    slug: 'cari-jodoh-muslim-medan',
    title: "Cari jodoh muslim di Medan: taaruf bersama keluarga",
    description: "Cari jodoh muslim di Medan dengan niat menikah: lebih dari 80 anggota Niyyah dari Medan, adat dan keluarga, pertemuan halal, dan cara tetap aman.",
    published: '2026-12-18',
    updated: '2026-12-18',
    city: "Medan",
  },
  {
    key: "grad-semarang",
    locale: 'id',
    slug: 'cari-jodoh-muslim-semarang',
    title: "Cari jodoh muslim di Semarang: aplikasi taaruf untuk menikah",
    description: "Taaruf di Semarang saat lingkaran terasa sempit: lebih dari 70 anggota Niyyah dari Semarang, peran keluarga dan guru, pertemuan halal, dan keamanan.",
    published: '2026-12-18',
    updated: '2026-12-18',
    city: "Semarang",
  },
  {
    key: "grad-makassar",
    locale: 'id',
    slug: 'cari-jodoh-muslim-makassar',
    title: "Cari jodoh muslim di Makassar: taaruf dan restu keluarga",
    description: "Cari istri atau suami di Makassar dengan niat menikah: lebih dari 50 anggota Niyyah, adat dan uang panai, mahar, pertemuan halal, dan keamanan.",
    published: '2026-12-18',
    updated: '2026-12-18',
    city: "Makassar",
  },
  {
    key: "grad-malang",
    locale: 'id',
    slug: 'cari-jodoh-muslim-malang',
    title: "Cari jodoh muslim di Malang: taaruf di kota pelajar",
    description: "Taaruf di Malang untuk yang serius menikah: lebih dari 50 anggota Niyyah dari Malang, saran bagi mahasiswa, keluarga yang ikut, dan pertemuan halal.",
    published: '2026-12-18',
    updated: '2026-12-18',
    city: "Malang",
  },
  {
    key: "grad-yogyakarta",
    locale: 'id',
    slug: 'cari-jodoh-muslim-yogyakarta',
    title: "Cari jodoh muslim di Yogyakarta: taaruf dengan niat menikah",
    description: "Cari istri atau suami di Yogyakarta lewat aplikasi taaruf: lebih dari 40 anggota Niyyah, restu orang tua, rencana pindah, pertemuan halal, dan keamanan.",
    published: '2026-12-18',
    updated: '2026-12-18',
    city: "Yogyakarta",
  },
  {
    key: "grad-kuala-lumpur",
    locale: 'ms',
    slug: 'cari-jodoh-kuala-lumpur',
    title: "Cari jodoh di Kuala Lumpur: aplikasi cari jodoh halal",
    description: "Cari jodoh di Kuala Lumpur dengan niat berkahwin: lebih 40 ahli Niyyah dari KL, mahram dalam perbualan, pertemuan pertama yang halal dan tip keselamatan.",
    published: '2026-12-18',
    updated: '2026-12-18',
    city: "Kuala Lumpur",
  },
  {
    key: "grad-istanbul",
    locale: 'tr',
    slug: 'istanbul-evlilik-icin-tanisma',
    title: "İstanbul'da evlilik için tanışma: nikâh niyetiyle eş arayanlar",
    description: "İstanbul'da helal yoldan evlilik için tanışma: Niyyah'ta 70'ten fazla İstanbullu üye, aile ve mahrem yanında, ilk görüşme ve güvenlik önerileri.",
    published: '2026-12-18',
    updated: '2026-12-18',
    city: "İstanbul",
  },
  {
    key: "grad-ankara",
    locale: 'tr',
    slug: 'ankara-evlilik-icin-tanisma',
    title: "Ankara'da evlilik için tanışma: başkentte helal yoldan eş arama",
    description: "Ankara'da evlilik için tanışma: Niyyah'ta 20'den fazla Ankaralı üye, tayin ve taşınma soruları, aileyle helal ilk görüşme ve güvenlik önerileri.",
    published: '2026-12-18',
    updated: '2026-12-18',
    city: "Ankara",
  },
  {
    key: "grad-izmir",
    locale: 'tr',
    slug: 'izmir-evlilik-icin-tanisma',
    title: "İzmir'de evlilik için tanışma: dindar eş arayanlar için rehber",
    description: "İzmir'de evlilik için tanışma: Niyyah'ta 20'den fazla İzmirli üye, aynı değerleri paylaşan eşi bulmak, aileyle helal ilk görüşme ve güvenlik.",
    published: '2026-12-18',
    updated: '2026-12-18',
    city: "İzmir",
  },

  // ── gradovi i ključne riječi (18.12.2026) ───────────────
  {
    key: "kw-muslim-marriage-app",
    locale: 'ar',
    slug: 'tatbiq-zawaj',
    title: "تطبيق زواج: كيف يعمل خطوة خطوة بنية الزواج وحضور الأهل",
    description: "تطبيق زواج للمسلمين بنية واضحة: ملف صادق، وتحقق من وجه الرجال، ومحادثة بالاهتمام المتبادل، ومحرم في المحادثة، ثم الرؤية الشرعية والخطبة مع الأهل.",
    published: '2026-12-18',
    updated: '2026-12-18',
    aboutApp: true,
  },
  {
    key: "kw-muslim-marriage-site",
    locale: 'ar',
    slug: 'mawqi-zawaj-islami',
    title: "موقع زواج إسلامي: ما الذي يجب أن يتوفر فيه اليوم",
    description: "تبحث عن موقع زواج إسلامي موثوق؟ مشكلات مواقع الزواج القديمة، وستة أسئلة قبل التسجيل، وكيف يحمي Niyyah الخصوصية ويُشرك الأهل في التعارف بنية الزواج.",
    published: '2026-12-18',
    updated: '2026-12-18',
    aboutApp: true,
  },
  {
    key: "kw-halal-dating",
    locale: 'ar',
    slug: 'taaruf-shari',
    title: "التعارف الشرعي: مراحل زواج شرعي يبدأ أونلاين بعلم الأهل",
    description: "التعارف الشرعي عمليًّا: النية، والملف، والرسالة الأولى، وحدود المحادثة، والمحرم، والرؤية الشرعية، ثم الاستخارة والخطبة. دليل لمن يبدأ البحث عبر التطبيق.",
    published: '2026-12-18',
    updated: '2026-12-18',
    aboutApp: true,
  },
  {
    key: "kw-muslim-marriage-agency",
    locale: 'ar',
    slug: 'khattaba-iliktroniyya',
    title: "خطابة إلكترونية: ما يستطيعه تطبيق الزواج وما يبقى للعائلة",
    description: "هل تحلّ الخطابة الإلكترونية محلّ الخطابة التقليدية؟ مقارنة صادقة بين الاثنين، وما يفعله التطبيق، وما لا يعرفه، ودور الأهل والمحرم في التعارف بنية الزواج.",
    published: '2026-12-18',
    updated: '2026-12-18',
    aboutApp: true,
  },
  {
    key: "kw-divorced-muslims",
    locale: 'ar',
    slug: 'zawaj-al-mutallaqat',
    title: "زواج المطلقات والمطلقين: خطوات عملية للبحث بعد الطلاق",
    description: "زواج المطلقات والمطلقين عمليًّا: هل تذكر الطلاق في الملف، والحديث عن الأولاد، وحماية المرأة من المحتالين، ونصائح للرجال، ودور الأهل في البداية الجديدة.",
    published: '2026-12-18',
    updated: '2026-12-18',
    aboutApp: true,
  },
  {
    key: "kw-finding-a-righteous-spouse",
    locale: 'ar',
    slug: 'al-bahth-an-zawja-saliha',
    title: "البحث عن زوجة صالحة أو زوج صالح: علامات عملية",
    description: "البحث عن زوجة صالحة أو زوج صالح: ما معنى الصلاح في الواقع، وأين تبحث، وعلامات في الملف والمحادثة واللقاء، وأخطاء شائعة يقع فيها الباحثون عن الزواج.",
    published: '2026-12-18',
    updated: '2026-12-18',
    aboutApp: true,
  },
  {
    key: "kw-muslim-marriage-app",
    locale: 'bs',
    slug: 'aplikacija-za-brak',
    title: "Aplikacija za brak za muslimane: šta treba imati i kako radi",
    description: "Aplikacija za brak za muslimane: razgovor tek na obostrani interes, mahrem u razgovoru, provjera lica za muškarce i put od profila do nikaha.",
    published: '2026-12-18',
    updated: '2026-12-18',
    aboutApp: true,
  },
  {
    key: "kw-muslim-marriage-site",
    locale: 'bs',
    slug: 'muslimanski-sajt-za-upoznavanje',
    title: "Muslimanski sajt za upoznavanje: na šta paziti prije profila",
    description: "Muslimanski sajt za upoznavanje ili aplikacija za brak: kako prepoznati ozbiljno mjesto, upozoravajući znaci, lažni profili i kako to radi Niyyah.",
    published: '2026-12-18',
    updated: '2026-12-18',
    aboutApp: true,
  },
  {
    key: "kw-halal-dating",
    locale: 'bs',
    slug: 'halal-upoznavanje-aplikacija',
    title: "Halal upoznavanje preko aplikacije: kako izgleda u praksi",
    description: "Halal upoznavanje preko aplikacije korak po korak: nijet, prvi razgovori, mahrem, susret uz porodicu i česte greške koje upoznavanje izvedu iz granica.",
    published: '2026-12-18',
    updated: '2026-12-18',
    aboutApp: true,
  },
  {
    key: "kw-nikah-app",
    locale: 'bs',
    slug: 'nikah-aplikacija',
    title: "Nikah aplikacija: od prvog razgovora do nikaha, korak po korak",
    description: "Nikah aplikacija služi za upoznavanje, a nikah ostaje uživo. Šta aplikacija može, šta ne može, i osam koraka od profila do velija, svjedoka i mehra.",
    published: '2026-12-18',
    updated: '2026-12-18',
    aboutApp: true,
  },
  {
    key: "kw-divorced-muslims",
    locale: 'bs',
    slug: 'upoznavanje-razvedenih',
    title: "Upoznavanje razvedenih muslimana: novi brak bez stida",
    description: "Upoznavanje razvedenih muslimana i muslimanki: šta napisati na profilu, kako govoriti o djeci i prvom braku, uloga porodice i zaštita od prevaranata.",
    published: '2026-12-18',
    updated: '2026-12-18',
    aboutApp: true,
  },
  {
    key: "kw-serious-relationship",
    locale: 'bs',
    slug: 'ozbiljna-veza-za-brak',
    title: "Ozbiljna veza za brak: kako prepoznati ozbiljnu namjeru",
    description: "Ozbiljna veza za brak počinje jasnom namjerom i porodicom. Znaci ozbiljnosti, znaci da namjera nije ozbiljna, koliko upoznavanje treba trajati i kako dalje.",
    published: '2026-12-18',
    updated: '2026-12-18',
    aboutApp: true,
  },
  {
    key: "kw-muslim-women",
    locale: 'bs',
    slug: 'upoznavanje-muslimanki',
    title: "Upoznavanje muslimanki za brak: šta muškarac treba znati",
    description: "Upoznavanje muslimanki za brak: kako napisati prvu poruku, zašto je porodica pomoć, a ne prepreka, šta znače mahrem i provjera lica i šta nikako ne raditi.",
    published: '2026-12-18',
    updated: '2026-12-18',
    aboutApp: true,
  },
  {
    key: "kw-muslim-marriage-agency",
    locale: 'bs',
    slug: 'provodadzija-online',
    title: "Provodadžija online: bračno posredovanje danas i uloga porodice",
    description: "Provodadžija online i bračno posredovanje: kako je to nekad išlo, šta aplikacija za brak može preuzeti od provodadžije, a šta i danas mora porodica.",
    published: '2026-12-18',
    updated: '2026-12-18',
    aboutApp: true,
  },
  {
    key: "kw-halal-dating",
    locale: 'en',
    slug: 'halal-dating-app',
    title: "Halal dating app: what to look for and how to use one",
    description: "What a halal dating app really means in practice: no chat without mutual interest, family in the conversation, verified profiles, and how to keep it halal.",
    published: '2026-12-18',
    updated: '2026-12-18',
    aboutApp: true,
  },
  {
    key: "kw-muslim-marriage-site",
    locale: 'en',
    slug: 'muslim-marriage-site',
    title: "Muslim marriage site: how to choose a serious one",
    description: "How to tell a serious Muslim marriage site from a careless one: verification, privacy, family involvement, warning signs, and how to use one well for nikah.",
    published: '2026-12-18',
    updated: '2026-12-18',
    aboutApp: true,
  },
  {
    key: "kw-nikah-app",
    locale: 'en',
    slug: 'nikah-app',
    title: "Nikah app: the path from first message to nikah",
    description: "How a nikah app fits into the real path to marriage: intention, mutual interest, the mahram, the first meeting, istikhara and the nikah itself, step by step.",
    published: '2026-12-18',
    updated: '2026-12-18',
    aboutApp: true,
  },
  {
    key: "kw-muslim-singles",
    locale: 'en',
    slug: 'muslim-singles',
    title: "Muslim singles: where to meet a spouse for marriage today",
    description: "Where Muslim singles meet for marriage today: family, mosque, friends and marriage apps. How each route works and how to keep the goal on nikah, not browsing.",
    published: '2026-12-18',
    updated: '2026-12-18',
    aboutApp: true,
  },
  {
    key: "kw-divorced-muslims",
    locale: 'en',
    slug: 'divorced-muslim-singles',
    title: "Divorced Muslim singles: a practical guide to remarrying",
    description: "A practical guide for divorced Muslim singles: when you are ready, what to write in your profile, children, family, questions to ask and how to stay safe.",
    published: '2026-12-18',
    updated: '2026-12-18',
    aboutApp: true,
  },
  {
    key: "kw-muslim-matrimony",
    locale: 'en',
    slug: 'muslim-matrimony',
    title: "Muslim matrimony: matrimony sites, family or marriage app",
    description: "Muslim matrimony today: biodata sites, the family network and marriage apps compared honestly, with how families combine them to find a spouse within limits.",
    published: '2026-12-18',
    updated: '2026-12-18',
    aboutApp: true,
  },
  {
    key: "kw-revert-marriage",
    locale: 'en',
    slug: 'revert-muslim-marriage',
    title: "Revert Muslim marriage: finding a spouse as a convert",
    description: "A practical guide to revert Muslim marriage: building a circle, who acts as wali, involving a non-Muslim family, using a marriage app safely as a convert.",
    published: '2026-12-18',
    updated: '2026-12-18',
    aboutApp: true,
  },
  {
    key: "kw-taaruf-app",
    locale: 'id',
    slug: 'aplikasi-taaruf',
    title: "Aplikasi taaruf: ta'aruf untuk menikah, bersama keluarga",
    description: "Aplikasi taaruf untuk Muslim yang ingin menikah: percakapan hanya jika saling suka, mahram bisa ikut, pemeriksaan wajah, dan lokasi persis tidak pernah tampil.",
    published: '2026-12-18',
    updated: '2026-12-18',
    aboutApp: true,
  },
  {
    key: "kw-muslim-marriage-app",
    locale: 'id',
    slug: 'aplikasi-cari-jodoh-muslim',
    title: "Aplikasi cari jodoh Muslim: cara memakainya dengan benar",
    description: "Aplikasi cari jodoh Muslim: siapa yang ada di sana, apa yang dilakukan di minggu pertama, kesalahan yang sering terjadi, dan bagaimana Niyyah menjaga batasnya.",
    published: '2026-12-18',
    updated: '2026-12-18',
    aboutApp: true,
  },
  {
    key: "kw-muslim-marriage-agency",
    locale: 'id',
    slug: 'biro-jodoh-muslim-online',
    title: "Biro jodoh Muslim online atau aplikasi: mana yang cocok?",
    description: "Biro jodoh Muslim online, rumah ta'aruf, atau aplikasi: kelebihan dan kekurangan masing-masing, pertanyaan sebelum kirim biodata, dan cara menggabungkannya.",
    published: '2026-12-18',
    updated: '2026-12-18',
    aboutApp: true,
  },
  {
    key: "kw-divorced-muslims",
    locale: 'id',
    slug: 'cari-jodoh-janda-duda',
    title: "Cari jodoh janda dan duda Muslim: langkah praktisnya",
    description: "Cari jodoh sebagai janda atau duda Muslim: kapan siap memulai, apa yang ditulis di profil, kapan bercerita tentang masa lalu, serta peran anak dan keluarga.",
    published: '2026-12-18',
    updated: '2026-12-18',
    aboutApp: true,
  },
  {
    key: "kw-safe-online-matchmaking",
    locale: 'id',
    slug: 'taaruf-online-aman',
    title: "Taaruf online aman: delapan langkah dari profil sampai bertemu",
    description: "Taaruf online yang aman langkah demi langkah: pilih tempat beraturan, jaga data pribadi, libatkan mahram, jangan kirim uang, dan bertemu di tempat umum.",
    published: '2026-12-18',
    updated: '2026-12-18',
    aboutApp: true,
  },
  {
    key: "kw-righteous-spouse",
    locale: 'id',
    slug: 'cari-istri-sholehah',
    title: "Cari istri sholehah atau suami sholeh: apa yang dilihat",
    description: "Cari istri sholehah atau suami sholeh: tanda kesalehan dalam hal sehari-hari, pertanyaan yang membantu mengenalinya, dan cara mencarinya bersama keluarga.",
    published: '2026-12-18',
    updated: '2026-12-18',
    aboutApp: true,
  },

  // ── Muzzove početne stranice po pojmu, na jezicima gdje ih nismo imali (31.12.2026) ──
  {
    key: "kw-muslim-marriage-app",
    locale: 'de',
    slug: 'muslimische-heirats-app',
    title: "Muslimische Heirats-App: mit Absicht zur Nikah und Familie dabei",
    description: "Muslimische Heirats-App mit Gesichtsprüfung, Mahram im Gespräch und Schutz für Fotos: was sie können sollte, wie Niyyah funktioniert und für wen sie passt.",
    published: '2026-12-31',
    updated: '2026-12-31',
    aboutApp: true,
  },
  {
    key: "kw-muslim-marriage-app",
    locale: 'tr',
    slug: 'musluman-evlilik-uygulamasi',
    title: "Müslüman evlilik uygulaması: niyet, mahrem ve doğrulama",
    description: "Müslüman evlilik uygulamasında ne olmalı: niyet, ailenin yeri, yüz doğrulaması ve fotoğraf gizliliği. Niyyah nasıl çalışır ve kimler için yapıldı.",
    published: '2026-12-31',
    updated: '2026-12-31',
    aboutApp: true,
  },
  {
    key: "kw-muslim-marriage-app",
    locale: 'fr',
    slug: 'application-mariage-musulman',
    title: "Application de mariage musulman : intention, mahram et profils vérifiés",
    description: "Application de mariage musulman : ce qu’elle devrait offrir, la place du mahram, la vérification du visage, tes photos, et comment fonctionne Niyyah.",
    published: '2026-12-31',
    updated: '2026-12-31',
    aboutApp: true,
  },
  {
    key: "kw-muslim-marriage-app",
    locale: 'ms',
    slug: 'aplikasi-perkahwinan-muslim',
    title: "Aplikasi perkahwinan Muslim: niat, mahram dan profil disahkan",
    description: "Aplikasi perkahwinan Muslim untuk mencari jodoh: niat, ruang untuk mahram, pengesahan wajah dan privasi gambar. Bagaimana Niyyah berfungsi dan untuk siapa.",
    published: '2026-12-31',
    updated: '2026-12-31',
    aboutApp: true,
  },
  {
    key: "kw-muslim-singles",
    locale: 'de',
    slug: 'muslimische-singles',
    title: "Muslimische Singles kennenlernen: mit ernster Absicht",
    description: "Muslimische Singles in Deutschland, Österreich und der Schweiz: wo man sich mit Heiratsabsicht kennenlernt, was man früh klärt und wie man sich schützt.",
    published: '2026-12-31',
    updated: '2026-12-31',
    aboutApp: true,
  },
  {
    key: "kw-muslim-marriage-site",
    locale: 'tr',
    slug: 'islami-evlilik-sitesi',
    title: "İslami evlilik sitesi: üye olmadan önce bakılacak altı şey",
    description: "İslami evlilik sitesi, grup ya da uygulama: farkları neler, üye olmadan önce neye bakılır ve sahte profillerden nasıl korunulur.",
    published: '2026-12-31',
    updated: '2026-12-31',
    aboutApp: true,
  },
  {
    key: "kw-muslim-marriage-site",
    locale: 'fr',
    slug: 'site-de-rencontre-musulman-mariage',
    title: "Site de rencontre musulman pour le mariage : comment choisir",
    description: "Site de rencontre musulman, groupe ou application : les différences, six questions avant de s’inscrire pour le mariage et comment éviter les arnaques.",
    published: '2026-12-31',
    updated: '2026-12-31',
    aboutApp: true,
  },
]

export function articlesIn(locale: string) {
  return articles.filter((a) => a.locale === locale && !a.city)
}

/** Stranice za gradove jednog jezika, redom kako su upisane (najveći prvi). */
export function citiesIn(locale: string) {
  return articles.filter((a) => a.locale === locale && a.city)
}

/** Naslov spiska gradova; jezik bez prijevoda spisak ne pokazuje. */
export const citiesTitle: Partial<Record<GuideLocale, string>> = {
  bs: 'Upoznavanje za brak po gradovima',
  en: 'Muslim marriage by city',
  id: 'Cari jodoh muslim di kota Anda',
  ar: 'الزواج في مدينتك',
  tr: 'Şehrinde evlilik için tanışma',
  ms: 'Cari jodoh di bandar anda',
}

export function findArticle(locale: string, slug: string) {
  return articles.find((a) => a.locale === locale && a.slug === slug)
}

export function translationsOf(key: string) {
  return articles.filter((a) => a.key === key)
}

const bodies = import.meta.glob<string>('./*/*.md', { query: '?raw', import: 'default' })

export async function loadBody(a: GuideArticle) {
  const load = bodies[`./${a.locale}/${a.slug}.md`]
  if (!load) throw new Error(`Nema teksta za ${a.locale}/${a.slug}`)
  return load()
}

/** Tekst oko članaka, za jezike koji imaju vodič. */
export const guideUi: Record<
  GuideLocale,
  {
    name: string
    title: string
    lead: string
    metaDescription: string
    home: string
    updated: string
    minutes: string
    contents: string
    more: string
    note: string
    sectionKicker: string
    sectionTitle: string
    sectionLead: string
    all: string
    /**
     * Naslov odjeljka s čestim pitanjima u članku (`## …`, pitanja su
     * `### …`). Članak koji ga ima dobija i FAQPage u schemi.
     */
    faq: string
  }
> = {
  bs: {
    name: 'Vodič',
    title: 'Vodič za brak s namjerom',
    lead: 'Pitanja koja ljudi postavljaju prije nikaha: ko je mahrem, šta je halal, šta pitati prije braka. Odgovori s izvorima, bez fetvi.',
    metaDescription:
      'Vodič za muslimane koji traže bračnog druga: mahrem, veli, nikah, mehr, pitanja prije braka i upoznavanje u granicama. Odgovori s izvorima.',
    home: 'Početna',
    updated: 'Ažurirano',
    minutes: 'min čitanja',
    contents: 'U ovom tekstu',
    more: 'Još iz vodiča',
    note: 'Ne izdajemo fetve. Tekst navodi izvore i ono što je među učenjacima poznato, a za vlastitu situaciju pitaj imama kojem vjeruješ.',
    sectionKicker: 'Vodič',
    sectionTitle: 'Pitanja koja dolaze prije nikaha.',
    sectionLead: 'Za tebe i za porodicu: šta islam kaže, i kako to izgleda kad se upoznaje danas.',
    all: 'Cijeli vodič',
    faq: 'Česta pitanja',
  },
  en: {
    name: 'Guide',
    title: 'A guide to marriage with intention',
    lead: 'The questions people ask before the nikah: who is a mahram, what is halal, what to ask before marriage. Answers with sources, not fatwas.',
    metaDescription:
      'A guide for Muslims looking for a spouse: mahram, wali, nikah, mahr, questions before marriage and getting to know someone within the limits.',
    home: 'Home',
    updated: 'Updated',
    minutes: 'min read',
    contents: 'In this article',
    more: 'More from the guide',
    note: 'We do not issue fatwas. This text cites its sources and what is known among scholars; for your own situation, ask an imam you trust.',
    sectionKicker: 'Guide',
    sectionTitle: 'The questions that come before the nikah.',
    sectionLead: 'For you and your family: what Islam says, and how it looks when people meet today.',
    all: 'The whole guide',
    faq: 'Frequently asked questions',
  },
  de: {
    name: 'Ratgeber',
    title: 'Ratgeber: Heiraten mit Absicht',
    lead: 'Die Fragen vor der Nikah: Wer ist ein Mahram, was ist halal, was fragt man vor der Heirat. Antworten mit Quellen, keine Fatwas.',
    metaDescription:
      'Ratgeber für Muslime auf Ehepartnersuche: Mahram, Wali, Nikah, Mahr, Fragen vor der Heirat und Kennenlernen in den Grenzen. Antworten mit Quellen.',
    home: 'Startseite',
    updated: 'Aktualisiert',
    minutes: 'Min. Lesezeit',
    contents: 'In diesem Artikel',
    more: 'Mehr aus dem Ratgeber',
    note: 'Wir erteilen keine Fatwas. Der Text nennt seine Quellen und das, was unter Gelehrten bekannt ist; für deine eigene Situation frag einen Imam, dem du vertraust.',
    sectionKicker: 'Ratgeber',
    sectionTitle: 'Die Fragen, die vor der Nikah kommen.',
    sectionLead: 'Für dich und deine Familie: was der Islam sagt und wie es aussieht, wenn man sich heute kennenlernt.',
    all: 'Zum Ratgeber',
    faq: 'Häufige Fragen',
  },
  tr: {
    name: 'Rehber',
    title: 'Niyetle evlilik rehberi',
    lead: 'Nikâhtan önce sorulan sorular: mahrem kimdir, ne helaldir, evlenmeden önce ne sorulur. Kaynaklı cevaplar, fetva değil.',
    metaDescription:
      'Eş arayan Müslümanlar için rehber: mahrem, veli, nikâh, mehir, evlilik öncesi sorular ve sınırlar içinde tanışma. Kaynaklı cevaplar.',
    home: 'Ana sayfa',
    updated: 'Güncellendi',
    minutes: 'dk okuma',
    contents: 'Bu yazıda',
    more: 'Rehberden daha fazlası',
    note: 'Fetva vermiyoruz. Bu yazı kaynaklarını ve âlimler arasında bilinenleri aktarır; kendi durumun için güvendiğin bir imama danış.',
    sectionKicker: 'Rehber',
    sectionTitle: 'Nikâhtan önce gelen sorular.',
    sectionLead: 'Senin ve ailen için: İslam ne diyor ve bugün tanışırken bu nasıl görünüyor.',
    all: 'Tüm rehber',
    faq: 'Sık sorulan sorular',
  },
  id: {
    name: 'Panduan',
    title: 'Panduan menikah dengan niat',
    lead: 'Pertanyaan yang muncul sebelum akad nikah: bagaimana ta\'aruf dijalankan, apa batasannya, apa yang ditanyakan sebelum menikah. Jawaban dengan sumber, bukan fatwa.',
    metaDescription:
      'Panduan bagi Muslim yang mencari pasangan hidup: ta\'aruf, khitbah, pertanyaan sebelum menikah, dan berkenalan dalam batas syariat. Jawaban dengan sumber.',
    home: 'Beranda',
    updated: 'Diperbarui',
    minutes: 'menit baca',
    contents: 'Dalam tulisan ini',
    more: 'Lainnya dari panduan',
    note: 'Kami tidak mengeluarkan fatwa. Tulisan ini menyebutkan sumbernya dan apa yang dikenal di kalangan ulama; untuk keadaanmu sendiri, tanyakan kepada ustadz atau imam yang kamu percaya.',
    sectionKicker: 'Panduan',
    sectionTitle: 'Pertanyaan sebelum akad nikah.',
    sectionLead: 'Untukmu dan keluargamu: apa kata Islam, dan bagaimana praktiknya saat berkenalan hari ini.',
    all: 'Semua panduan',
    faq: 'Pertanyaan yang sering diajukan',
  },
  fr: {
    name: 'Guide',
    title: 'Guide du mariage avec intention',
    lead: 'Les questions qu’on se pose avant le nikah : qui est mahram, ce qui est halal, quoi demander avant le mariage. Des réponses avec leurs sources, pas des fatwas.',
    metaDescription: 'Guide pour les musulmans qui cherchent un époux ou une épouse : mahram, wali, nikah, dot (mahr), questions avant le mariage et rencontre dans les limites.',
    home: 'Accueil',
    updated: 'Mis à jour',
    minutes: 'min de lecture',
    contents: 'Dans cet article',
    more: 'À lire aussi dans le guide',
    note: 'Nous ne délivrons pas de fatwas. Ce texte cite ses sources et ce qui est connu chez les savants ; pour ta propre situation, demande à un imam en qui tu as confiance.',
    sectionKicker: 'Guide',
    sectionTitle: 'Les questions qui viennent avant le nikah.',
    sectionLead: 'Pour toi et ta famille : ce que dit l’islam, et à quoi cela ressemble quand on se rencontre aujourd’hui.',
    all: 'Tout le guide',
    faq: 'Questions fréquentes',
  },
  ms: {
    name: 'Panduan',
    title: 'Panduan berkahwin dengan niat',
    lead: 'Soalan yang ditanya sebelum akad nikah: siapa mahram, apa yang halal, apa yang perlu ditanya sebelum berkahwin. Jawapan bersama sumber, bukan fatwa.',
    metaDescription: 'Panduan untuk Muslim yang mencari jodoh: mahram, wali, rukun nikah, mas kahwin, soalan sebelum berkahwin dan ta\'aruf dalam batas syarak. Jawapan bersama sumber.',
    home: 'Utama',
    updated: 'Dikemas kini',
    minutes: 'minit bacaan',
    contents: 'Dalam tulisan ini',
    more: 'Lagi daripada panduan',
    note: 'Kami tidak mengeluarkan fatwa. Tulisan ini menyebut sumbernya dan apa yang dikenali dalam kalangan ulama; untuk keadaan kamu sendiri, tanyalah ustaz atau imam yang kamu percayai.',
    sectionKicker: 'Panduan',
    sectionTitle: 'Soalan yang datang sebelum akad nikah.',
    sectionLead: 'Untuk kamu dan keluarga: apa kata Islam, dan bagaimana rupanya apabila berkenalan untuk berkahwin hari ini.',
    all: 'Semua panduan',
    faq: 'Soalan lazim',
  },
  ar: {
    name: 'الدليل',
    title: 'دليل الزواج بنية صادقة',
    lead: 'الأسئلة التي يطرحها الناس قبل عقد النكاح: من هو المحرم، وما الحلال، وماذا تسأل قبل الزواج. إجابات بمصادرها، لا فتاوى.',
    metaDescription: 'دليل للمسلمين الباحثين عن شريك الحياة: المحرم والوليّ وعقد النكاح والمهر وأسئلة قبل الزواج والتعارف في حدود الشرع. إجابات بمصادرها.',
    home: 'الرئيسية',
    updated: 'آخر تحديث',
    minutes: 'دقائق قراءة',
    contents: 'في هذا المقال',
    more: 'المزيد من الدليل',
    note: 'نحن لا نُصدر فتاوى. يذكر هذا النص مصادره وما هو معروف عند العلماء، وفي حالتك أنت اسأل إمامًا تثق به.',
    sectionKicker: 'الدليل',
    sectionTitle: 'أسئلة تسبق عقد النكاح.',
    sectionLead: 'لك ولأهلك: ماذا يقول الإسلام، وكيف يبدو ذلك حين يتعارف الناس اليوم.',
    all: 'الدليل كاملًا',
    faq: 'أسئلة شائعة',
  },
  ur: {
    name: 'رہنمائی',
    title: 'نیت کے ساتھ نکاح: ایک رہنمائی',
    lead: 'وہ سوال جو لوگ نکاح سے پہلے پوچھتے ہیں: محرم کون ہے، کیا حلال ہے، شادی سے پہلے کیا پوچھیں۔ حوالوں کے ساتھ جواب، فتوے نہیں۔',
    metaDescription: 'رشتہ تلاش کرنے والے مسلمانوں کے لیے رہنمائی: محرم، ولی، نکاح، حق مہر، شادی سے پہلے سوالات اور حدود میں رہ کر جان پہچان۔ حوالوں کے ساتھ جواب۔',
    home: 'صفحۂ اول',
    updated: 'تازہ کاری',
    minutes: 'منٹ کا مطالعہ',
    contents: 'اس مضمون میں',
    more: 'رہنمائی سے مزید',
    note: 'ہم فتویٰ نہیں دیتے۔ یہ مضمون اپنے حوالے اور علماء کے ہاں معروف بات بیان کرتا ہے؛ اپنی صورتحال کے لیے کسی ایسے عالم سے پوچھیں جن پر آپ کو اعتماد ہو۔',
    sectionKicker: 'رہنمائی',
    sectionTitle: 'وہ سوال جو نکاح سے پہلے آتے ہیں۔',
    sectionLead: 'آپ کے اور آپ کے خاندان کے لیے: اسلام کیا کہتا ہے، اور آج رشتے کی جان پہچان کیسی دکھتی ہے۔',
    all: 'پوری رہنمائی',
    faq: 'اکثر پوچھے جانے والے سوالات',
  },
  ru: {
    name: 'Руководство',
    title: 'Руководство: брак с намерением',
    lead: 'Вопросы, которые задают до никаха: кто такой махрам, какие есть условия, о чём спросить до брака. Ответы с источниками, а не фетвы.',
    metaDescription:
      'Руководство для мусульман, которые ищут мужа или жену: махрам, вали, условия никаха, махр, вопросы перед браком и знакомство в дозволенных границах.',
    home: 'Главная',
    updated: 'Обновлено',
    minutes: 'мин чтения',
    contents: 'В этом тексте',
    more: 'Ещё из руководства',
    note: 'Мы не выносим фетв. Текст приводит источники и то, что известно среди учёных; о своей ситуации спросите имама, которому доверяете.',
    sectionKicker: 'Руководство',
    sectionTitle: 'Вопросы, которые возникают до никаха.',
    sectionLead: 'Для вас и вашей семьи: что говорит ислам и как это выглядит, когда люди знакомятся сегодня.',
    all: 'Всё руководство',
    faq: 'Частые вопросы',
  },
}
