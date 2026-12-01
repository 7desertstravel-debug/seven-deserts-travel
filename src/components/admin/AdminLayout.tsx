import { NavLink, Outlet } from 'react-router-dom'
import {
  Compass, Home, Image as ImageIcon, Info, LogOut,
  MapPin, MessageSquare, Palmtree, Route as RouteIcon, Sparkles, type LucideIcon,
} from 'lucide-react'
import { useAdminAuth } from '@/context/AdminAuthContext'
import { PAGE_REGISTRY } from '@/lib/adminPageRegistry'

const PAGE_ICONS: Record<string, LucideIcon> = {
  home: Home,
  tailored: Sparkles,
  'travel-guide': RouteIcon,
  'about-oman': Palmtree,
  about: Info,
  visa: MapPin,
  'rent-car': MapPin,
  contact: MessageSquare,
}

const PAGE_LINKS = PAGE_REGISTRY.map((p) => ({
  to: `/admin/pages/${p.slug}`,
  label: p.title,
  icon: PAGE_ICONS[p.slug] ?? Info,
}))

export function AdminLayout() {
  const { user, signOut } = useAdminAuth()

  return (
    <div className="flex min-h-screen bg-sand-50">
      <aside className="flex w-64 shrink-0 flex-col border-e border-sand-200 bg-white">
        <div className="flex items-center gap-2.5 border-b border-sand-100 px-5 py-5">
          <img src="/logo.jpg" alt="" className="h-9 w-9 rounded-full object-cover ring-2 ring-gold-400/50" />
          <div>
            <p className="font-display text-sm font-bold text-sand-900">7 Deserts</p>
            <p className="text-xs text-sand-500">Content Manager</p>
          </div>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          <p className="px-3 pb-2 text-xs font-semibold uppercase tracking-wider text-sand-400">
            Content
          </p>
          <NavLink
            to="/admin/tours"
            className={({ isActive }) =>
              `flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                isActive ? 'bg-gold-50 text-gold-700' : 'text-sand-700 hover:bg-sand-100'
              }`
            }
          >
            <Compass className="h-4 w-4" />
            Tours & Categories
          </NavLink>
          <NavLink
            to="/admin/images"
            className={({ isActive }) =>
              `flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                isActive ? 'bg-gold-50 text-gold-700' : 'text-sand-700 hover:bg-sand-100'
              }`
            }
          >
            <ImageIcon className="h-4 w-4" />
            Image Library
          </NavLink>

          <p className="px-3 pb-2 pt-4 text-xs font-semibold uppercase tracking-wider text-sand-400">
            Pages
          </p>
          {PAGE_LINKS.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                  isActive ? 'bg-gold-50 text-gold-700' : 'text-sand-700 hover:bg-sand-100'
                }`
              }
            >
              <Icon className="h-4 w-4" />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-sand-100 p-4">
          <p className="truncate px-1 text-xs text-sand-500">{user?.email}</p>
          <button
            type="button"
            onClick={() => signOut()}
            className="mt-2 flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium text-sand-600 transition hover:bg-sand-100"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto p-8">
        <Outlet />
      </main>
    </div>
  )
}
