import { isGuideLocale } from '~/guide/registry'
import { isRamadanLocale } from '~/ramadan/nav'

/**
 * Adresa trenutne stranice na drugom jeziku — ili najbliže što postoji.
 *
 * Landing postoji na svim jezicima, vodič samo na nekima, a neki članci
 * samo na bosanskom. Kad stranice na tom jeziku nema, `switchLocalePath`
 * vrati prazno; tada link vodi na vodič tog jezika (ako ga ima), inače na
 * njegovu početnu — nikad na adresu koja ne postoji.
 */
export function useLanguageLink() {
  const switchLocalePath = useSwitchLocalePath()
  const localePath = useLocalePath()
  const route = useRoute()

  return (code: string) => {
    const same = switchLocalePath(code)
    if (same) return same
    const name = String(route.name ?? '')
    if (name.startsWith('pitanja') && isGuideLocale(code)) return localePath({ name: 'pitanja' }, code)
    if (name.startsWith('ramazan') && isRamadanLocale(code)) return localePath({ name: 'ramazan' }, code)
    return name.startsWith('vodic') && isGuideLocale(code) ? localePath('/vodic', code) : localePath('/', code)
  }
}
