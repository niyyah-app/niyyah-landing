/** Samo ono što treba podnožju i meniju jezika: vremena i tekstovi kalendara
 * (registry.ts, times.json) ne smiju ući u svaku stranicu. */
export const ramadanLocales = ['bs', 'en', 'de', 'tr', 'id', 'ms', 'ar'] as const
export type RamadanLocale = (typeof ramadanLocales)[number]
export const isRamadanLocale = (l: string): l is RamadanLocale => (ramadanLocales as readonly string[]).includes(l)

export const ramadanH1: Record<RamadanLocale, string> = {
  bs: 'Vaktija za ramazan 2027',
  en: 'Ramadan 2027 timetable',
  de: 'Ramadan-Kalender 2027',
  tr: '2027 Ramazan imsakiyesi',
  id: 'Jadwal imsakiyah Ramadhan 2027',
  ms: 'Jadual Ramadan 2027',
  ar: 'إمساكية رمضان 2027',
}
