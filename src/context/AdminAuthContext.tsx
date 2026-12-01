import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import type { User } from '@supabase/supabase-js'
import { supabase, isSupabaseConfigured } from '@/lib/supabase'

type AdminAuthState = {
  user: User | null
  isAdmin: boolean
  loading: boolean
  signIn: (email: string, password: string) => Promise<void>
  signOut: () => Promise<void>
}

const AdminAuthContext = createContext<AdminAuthState | null>(null)

export function AdminAuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isAdmin, setIsAdmin] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const client = supabase
    if (!client) {
      setLoading(false)
      return
    }

    const checkAdmin = async (nextUser: User | null) => {
      setUser(nextUser)
      if (!nextUser) {
        setIsAdmin(false)
        return
      }
      const { data } = await client
        .from('admin_users')
        .select('user_id')
        .eq('user_id', nextUser.id)
        .maybeSingle()
      setIsAdmin(Boolean(data))
    }

    client.auth.getSession().then(({ data }) => {
      checkAdmin(data.session?.user ?? null).finally(() => setLoading(false))
    })

    const { data: subscription } = client.auth.onAuthStateChange((_event, session) => {
      checkAdmin(session?.user ?? null)
    })

    return () => subscription.subscription.unsubscribe()
  }, [])

  const signIn = async (email: string, password: string) => {
    const client = supabase
    if (!client) throw new Error('Supabase is not configured')
    const { error } = await client.auth.signInWithPassword({ email, password })
    if (error) throw error
  }

  const signOut = async () => {
    if (!supabase) return
    await supabase.auth.signOut()
  }

  return (
    <AdminAuthContext.Provider value={{ user, isAdmin, loading, signIn, signOut }}>
      {children}
    </AdminAuthContext.Provider>
  )
}

export function useAdminAuth() {
  const ctx = useContext(AdminAuthContext)
  if (!ctx) throw new Error('useAdminAuth must be used within AdminAuthProvider')
  return ctx
}

export { isSupabaseConfigured }
