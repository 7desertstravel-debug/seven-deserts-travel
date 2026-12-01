import { FormEvent, useState } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { Lock } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { useAdminAuth, isSupabaseConfigured } from '@/context/AdminAuthContext'

export function AdminLoginPage() {
  const { user, isAdmin, loading, signIn } = useAdminAuth()
  const location = useLocation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  if (!loading && user && isAdmin) {
    const from = (location.state as { from?: Location })?.from
    return <Navigate to={from?.pathname ?? '/admin'} replace />
  }

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      await signIn(email, password)
    } catch {
      setError('Invalid email or password.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-sand-100 px-4">
      <div className="w-full max-w-sm rounded-3xl border border-sand-200 bg-white p-8 shadow-xl shadow-sand-900/5">
        <div className="flex flex-col items-center gap-3 text-center">
          <img src="/logo.jpg" alt="" className="h-14 w-14 rounded-full object-cover ring-2 ring-gold-400/50" />
          <div>
            <h1 className="font-display text-2xl font-bold text-sand-900">Admin Login</h1>
            <p className="mt-1 text-sm text-sand-500">7 Deserts content manager</p>
          </div>
        </div>

        {!isSupabaseConfigured && (
          <p className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-center text-xs text-amber-900">
            Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to .env to enable the admin panel.
          </p>
        )}

        <form onSubmit={onSubmit} className="mt-6 space-y-5">
          <label className="block text-sm font-medium text-sand-700">
            Email
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input-field"
            />
          </label>
          <label className="block text-sm font-medium text-sand-700">
            Password
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input-field"
            />
          </label>
          {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
          <Button type="submit" className="w-full gap-2" disabled={submitting || !isSupabaseConfigured}>
            <Lock className="h-4 w-4" />
            Sign In
          </Button>
        </form>
      </div>
    </div>
  )
}
