import { translate } from '../locales'
import type { TranslationKey } from '../locales/da'
import { useSettings } from './useSettings'

export function useT() {
  const { lang } = useSettings()

  return (key: TranslationKey) => translate(lang, key)
}