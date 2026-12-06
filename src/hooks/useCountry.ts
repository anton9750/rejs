import { useEffect, useState } from 'react'
import { fetchCountry } from '../services/restCountries'
import { fetchWikiSummary, type WikiSummary } from '../services/wikipedia'
import type { CountryInfo, Lang } from '../types/content'

// Definerer hvilken data og hvilke statusværdier vores hook skal holde styr på.
interface CountryState {
  country: CountryInfo | null
  summary: WikiSummary | null
  history: WikiSummary | null
  notFound: boolean
  loading: boolean
  error: boolean
}

// INITIAL indeholder standardværdierne, som bruges, når hooken starter eller nulstilles.
const INITIAL: CountryState = {
  country: null,
  summary: null,
  history: null,
  notFound: false,
  loading: true,
  error: false
}

export function useCountry(name: string, lang: Lang): CountryState {

  // useState opretter en state, som gemmer landets data og forskellige statusværdier.
  // setState bruges til at opdatere state, når vi modtager nye data fra API'et.
  const [state, setState] = useState<CountryState>(INITIAL)

  // useEffect håndterer sideeffekter, i dette tilfælde hentning af data fra eksterne API'er.
  useEffect(() => {

    // Hvis der ikke er angivet et landenavn, stopper vi funktionen.
    if (!name) {
      return
    }

    // Bruges til at kontrollere, om komponenten stadig er aktiv.
    // Det forhindrer os i at opdatere state efter komponenten er blevet fjernet.
    let cancelled = false

    // Nulstiller state, så tidligere landedata ikke vises under indlæsning af et nyt land.
    setState(INITIAL)

    // async gør det muligt at bruge await til at vente på svar fra API'erne.
    async function load() {
      try {

        // Henter information om landet fra REST Countries API.
        const country = await fetchCountry(name)

        // Hvis landet ikke findes, opdateres state med notFound.
        if (!country) {
          if (!cancelled) setState({ ...INITIAL, loading: false, notFound: true })
          return
        }

        // Ternary: Hvis sproget er dansk, og et dansk navn findes, bruges det.
        // Ellers bruges landets engelske navn.
        const localTitle = lang === 'da' && country.danishName
          ? country.danishName
          : country.name

        // Henter en Wikipedia-beskrivelse af landet på det valgte sprog.
        // catch håndterer fejl, så vi i stedet forsøger at hente den engelske version.
        // Hvis begge forespørgsler fejler, returneres null.
        const summary = await fetchWikiSummary(localTitle, lang).catch(() =>
          fetchWikiSummary(country.name, 'en').catch(() => null),
        )

        // Henter landets historiske information fra Wikipedia på engelsk.
        // Hvis forespørgslen fejler, returneres null.
        const history = await fetchWikiSummary(`History of ${country.name}`, 'en').catch(() => null)

        // Kontrollerer, at komponenten stadig er aktiv, før state opdateres.
        if (!cancelled) {
          setState({
            country,
            summary,
            history,
            notFound: false,
            loading: false,
            error: false
          })
        }

      } catch {

        // Hvis der opstår en uventet fejl under hentningen af landets data,
        // opdateres state, så loading stopper, og error bliver true.
        if (!cancelled) setState({ ...INITIAL, loading: false, error: true })
      }
    }

    // Starter den asynkrone funktion, som henter alle nødvendige data.
    load()

    // Cleanup-funktion, som React kører, når effekten skal ryddes op.
    // Her markerer vi forespørgslen som annulleret.
    return () => {
      cancelled = true
    }

  // Dependency array:
  // React overvåger værdierne name og lang.
  // Hvis en af disse værdier ændrer sig, kører useEffect igen.
  // Det betyder, at vi automatisk henter nye data, når brugeren vælger et andet land
  // eller skifter sprog.
  // Hvis ingen af værdierne ændrer sig, kører effekten ikke igen på grund af disse dependencies.
  }, [name, lang])

  // Returnerer den aktuelle state, så komponenter kan bruge landets data og statusværdier.
  return state
}