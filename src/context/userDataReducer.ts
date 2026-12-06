import type { ItemKind, ItemRef, Lang } from '../types/content'

// Beskriver en samling med elementer og oprettelsesdato.
export interface Collection {
  id: string
  name: string
  description: string
  items: ItemRef[]
  createdAt: string
}

// Gemmer en bedømmelse sammen med det tilhørende element.
export interface RatingEntry {
  value: number
  item: ItemRef
}

// Samler brugerens favoritter, bedømmelser og samlinger.
export interface UserDataState {
  favorites: ItemRef[]
  ratings: Record<string, RatingEntry>
  collections: Collection[]
}

// Standardværdier, når brugeren ikke har gemte data.
export const EMPTY_USER_DATA: UserDataState = {
  favorites: [],
  ratings: {},
  collections: [],
}

export const MIN_RATING = 1
export const MAX_RATING = 5

// Opretter en unik nøgle ud fra elementets type, sprog og titel.
export function itemKey(item: Pick<ItemRef, 'kind' | 'lang' | 'title'>): string {
  return `${item.kind}:${item.lang}:${item.title}`
}

// Kontrollerer, om en værdi er et objekt.
function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

// Kontrollerer, om data har den korrekte struktur for et element.
function isItemRef(value: unknown): value is ItemRef {
  if (!isObject(value)) return false

  return (
    (value.kind === 'event' || value.kind === 'person') &&
    (value.lang === 'da' || value.lang === 'en') &&
    typeof value.title === 'string' &&
    typeof value.displayTitle === 'string' &&
    (value.year === undefined || typeof value.year === 'number')
  )
}

// Validerer data fra localStorage og fjerner ugyldige værdier.
export function sanitizeUserData(raw: unknown): UserDataState {
  if (!isObject(raw)) return EMPTY_USER_DATA

  // Filtrerer ugyldige favoritter fra.
  const favorites = Array.isArray(raw.favorites)
    ? raw.favorites.filter(isItemRef)
    : []

  // Kontrollerer og genskaber gyldige bedømmelser.
  const ratings: Record<string, RatingEntry> = {}

  if (isObject(raw.ratings)) {
    for (const [key, entry] of Object.entries(raw.ratings)) {
      if (isObject(entry) && typeof entry.value === 'number' && isItemRef(entry.item)) {
        ratings[key] = { value: entry.value, item: entry.item }
      }
    }
  }

  // Kontrollerer og genskaber gyldige samlinger.
  const collections: Collection[] = []

  if (Array.isArray(raw.collections)) {
    for (const entry of raw.collections) {
      if (
        isObject(entry) &&
        typeof entry.id === 'string' &&
        typeof entry.name === 'string' &&
        typeof entry.description === 'string' &&
        typeof entry.createdAt === 'string' &&
        Array.isArray(entry.items)
      ) {
        collections.push({
          id: entry.id,
          name: entry.name,
          description: entry.description,
          createdAt: entry.createdAt,
          items: entry.items.filter(isItemRef),
        })
      }
    }
  }

  return { favorites, ratings, collections }
}