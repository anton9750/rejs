import { useEffect, useState } from 'react'
import type { BilingualTitle } from '../types/content'
import { useSettings } from './useSettings'
import { useWikiSummaries } from './useWikiSummaries'

/** Picks the right language title from a bilingual list and loads its summary. */
export function useFeaturedSummaries(list: BilingualTitle[]) {
  const { lang } = useSettings()
  const [titles, setTitles] = useState(() => list.map((entry) => entry[lang]))

  useEffect(() => {
    setTitles(list.map((entry) => entry[lang]))
  }, [list, lang])
  return useWikiSummaries(titles, lang)
}
