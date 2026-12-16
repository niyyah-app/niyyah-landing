/**
 * Ocjena s Google Playa (vlasnik, 6.12.2026), za značku u mišljenjima i
 * karticu uz telefon na vrhu početne.
 *
 * Brojevi su prepisani s Play konzole 16.12.2026 (4,623 i 431 ocjena) i
 * osvježavaju se ručno; broj ocjena je zaokružen naniže, uz „+".
 */
export const PLAY_RATING = 4.6
export const PLAY_COUNT = 400

export function usePlayRating() {
  const c = useCopy()
  const { locale } = useI18n()
  const { googlePlayUrl, googlePlayLive } = useRuntimeConfig().public

  function num(n: number, digits = 0) {
    // Pregledači bosanski često ne znaju i pišu „4.5"; kod nas je „4,5".
    if (locale.value === 'bs') return digits ? n.toFixed(digits).replace('.', ',') : String(n)
    try {
      return new Intl.NumberFormat(locale.value, { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(n)
    } catch {
      return digits ? n.toFixed(digits) : String(n)
    }
  }

  // Brojevi u izolaciji smjera (LRI … PDI): u arapskom i drugim RTL jezicima
  // „+" iza broja je inače skakao ispred „Google Play".
  const ltr = (s: string) => `⁦${s}⁩`

  const rating = computed(() => num(PLAY_RATING, 1))
  const text = computed(() =>
    c.value.testimonials.play.replace('{rating}', ltr(rating.value)).replace('{count}', ltr(`${num(PLAY_COUNT)}+`)),
  )

  return {
    url: googlePlayUrl as string,
    live: Boolean(googlePlayLive && googlePlayUrl),
    rating,
    text,
  }
}
