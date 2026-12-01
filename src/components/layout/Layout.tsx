import { Outlet, useLocation } from 'react-router-dom'
import { Header } from './Header'
import { Footer } from './Footer'
const fullBleedRoutes = ['/']

export function Layout() {
  const { pathname } = useLocation()
  const isFullBleed = fullBleedRoutes.includes(pathname)

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className={`flex-1 ${isFullBleed ? '' : 'pt-20 sm:pt-24'}`}>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
