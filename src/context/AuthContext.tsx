import { createContext, useEffect, useState, type ReactNode } from 'react'
import type { Session, User } from '@supabase/supabase-js'
import { isSupabaseConfigured, supabase } from '../lib/supabase'

// Definerer hvilke data og funktioner Context deler.
export interface AuthContextValue {
  user: User | null
  loading: boolean
  configured: boolean
  signInWithGoogle: () => Promise<string | null>
  signOut: () => Promise<string | null>
}

// Opretter Context til global authentication.
export const AuthContext = createContext<AuthContextValue | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(isSupabaseConfigured)

  // Henter sessionen og lytter efter ændringer i loginstatus.
  useEffect(() => {
    if (!supabase) return

    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setLoading(false)
    })

    const { data } = supabase.auth.onAuthStateChange((_event, next) => {
      setSession(next)
    })

    // Afmelder lytteren, når komponenten fjernes.
    return () => data.subscription.unsubscribe()
  }, [])

  // Gør authentication-data tilgængelige for child-komponenter.
  return (
    <AuthContext.Provider
      value={{
        user: session?.user ?? null,
        loading,
        configured: isSupabaseConfigured,

        // Logger ind med Google via Supabase OAuth.
        signInWithGoogle: async () => {
          if (!supabase) return 'not-configured'

          const redirectTo = `${window.location.origin}${import.meta.env.BASE_URL}`

          const { error } = await supabase.auth.signInWithOAuth({
            provider: 'google',
            options: { redirectTo },
          })

          return error ? error.message : null
        },

        // Logger brugeren ud.
        signOut: async () => {
          if (!supabase) return null

          const { error } = await supabase.auth.signOut()
          return error ? error.message : null
        },
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}