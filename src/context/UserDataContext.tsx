import { createContext, useEffect, useState, type ReactNode } from 'react'
import { readJson, writeJson } from '../lib/storage'
import type { ItemRef } from '../types/content'
import { itemKey, sanitizeUserData, type Collection, type UserDataState } from './userDataReducer'

// Definerer data og funktioner, som Context deler.
export interface UserDataContextValue {
  state: UserDataState
  isFavorite: (item: ItemRef) => boolean
  toggleFavorite: (item: ItemRef) => void
  getRating: (item: ItemRef) => number | undefined
  rate: (item: ItemRef, value: number | null) => void
  createCollection: (name: string, description: string) => void
  updateCollection: (id: string, name: string, description: string) => void
  deleteCollection: (id: string) => void
  addToCollection: (id: string, item: ItemRef) => void
  removeFromCollection: (id: string, key: string) => void
  getCollection: (id: string) => Collection | undefined
}

// Opretter Context til brugerens data.
export const UserDataContext = createContext<UserDataContextValue | undefined>(undefined)

const STORAGE_KEY = 'tidsrejsen-user-data'

// Opretter et unikt ID til nye samlinger.
function newId(): string {
  return typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`
}

export function UserDataProvider({ children }: { children: ReactNode }) {
  // Henter brugerdata fra localStorage.
  const [state, setState] = useState<UserDataState>(() =>
    sanitizeUserData(readJson<unknown>(STORAGE_KEY, null)),
  )

  // Gemmer brugerdata, når state ændres.
  useEffect(() => {
    writeJson(STORAGE_KEY, state)
  }, [state])

  // Kontrollerer, om et element er favorit.
  const isFavorite = (item: ItemRef) =>
    state.favorites.some((favorite) => itemKey(favorite) === itemKey(item))

  // Tilføjer eller fjerner et element fra favoritter.
  const toggleFavorite = (item: ItemRef) => {
    setState((prev) => ({
      ...prev,
      favorites: prev.favorites.some((favorite) => itemKey(favorite) === itemKey(item))
        ? prev.favorites.filter((favorite) => itemKey(favorite) !== itemKey(item))
        : [...prev.favorites, item],
    }))
  }

  // Henter bedømmelsen for et element.
  const getRating = (item: ItemRef) => state.ratings[itemKey(item)]?.value

  // Gemmer eller fjerner en bedømmelse.
  const rate = (item: ItemRef, value: number | null) => {
    setState((prev) => {
      const ratings = { ...prev.ratings }
      if (value === null) delete ratings[itemKey(item)]
      else ratings[itemKey(item)] = { item, value }
      return { ...prev, ratings }
    })
  }

  // Opretter en ny samling.
  const createCollection = (name: string, description: string) => {
    setState((prev) => ({
      ...prev,
      collections: [
        ...prev.collections,
        { id: newId(), name, description, items: [], createdAt: new Date().toISOString() },
      ],
    }))
  }

  // Opdaterer en eksisterende samling.
  const updateCollection = (id: string, name: string, description: string) => {
    setState((prev) => ({
      ...prev,
      collections: prev.collections.map((collection) =>
        collection.id === id ? { ...collection, name, description } : collection,
      ),
    }))
  }

  // Sletter en samling.
  const deleteCollection = (id: string) => {
    setState((prev) => ({
      ...prev,
      collections: prev.collections.filter((collection) => collection.id !== id),
    }))
  }

  // Tilføjer et element til en samling.
  const addToCollection = (id: string, item: ItemRef) => {
    setState((prev) => ({
      ...prev,
      collections: prev.collections.map((collection) =>
        collection.id === id && !collection.items.some((entry) => itemKey(entry) === itemKey(item))
          ? { ...collection, items: [...collection.items, item] }
          : collection,
      ),
    }))
  }

  // Fjerner et element fra en samling.
  const removeFromCollection = (id: string, key: string) => {
    setState((prev) => ({
      ...prev,
      collections: prev.collections.map((collection) =>
        collection.id === id
          ? { ...collection, items: collection.items.filter((item) => itemKey(item) !== key) }
          : collection,
      ),
    }))
  }

  // Finder en samling ud fra dens ID.
  const getCollection = (id: string) =>
    state.collections.find((collection) => collection.id === id)

  return (
    <UserDataContext.Provider
      value={{
        state,
        isFavorite,
        toggleFavorite,
        getRating,
        rate,
        createCollection,
        updateCollection,
        deleteCollection,
        addToCollection,
        removeFromCollection,
        getCollection,
      }}
    >
      {children}
    </UserDataContext.Provider>
  )
}