import { createContext, useEffect, useState, type ReactNode } from 'react'
import { readString, writeString } from '../lib/storage'
import type { Lang } from '../types/content'

// Context deler sproget og funktionen til at ændre det.
export interface SettingsContextValue {
  lang: Lang
  setLang: (lang: Lang) => void
}

export const SettingsContext = createContext<SettingsContextValue | undefined>(undefined)

const STORAGE_KEY = 'tidsrejsen-lang'

// Henter det gemte sprog eller bruger dansk som standard.
function getInitialLang(): Lang {
  const stored = readString(STORAGE_KEY)
  return stored === 'da' || stored === 'en' ? stored : 'da'
}

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(getInitialLang)

  // Opdaterer sidens HTML-sprog, når sproget ændres.
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  // Gør sproget og setLang tilgængelige for child-komponenter.
  return (
    <SettingsContext.Provider
      value={{
        lang,
        setLang: (next) => {
          setLangState(next)
          writeString(STORAGE_KEY, next)
        },
      }}
    >
      {children}
    </SettingsContext.Provider>
  )
}