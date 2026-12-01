import { Routes, Route, Outlet, Navigate } from 'react-router-dom'
import { WhatsAppButton } from '@/components/WhatsAppButton'
import { Layout } from '@/components/layout/Layout'
import { SiteContentProvider } from '@/context/SiteContentContext'
import { AdminAuthProvider } from '@/context/AdminAuthContext'
import { AdminProtectedRoute } from '@/components/AdminProtectedRoute'
import { AdminLayout } from '@/components/admin/AdminLayout'
import { HomePage } from '@/pages/HomePage'
import { ToursPage } from '@/pages/ToursPage'
import { TourDetailPage } from '@/pages/TourDetailPage'
import { AboutPage, VisaPage, RentCarPage } from '@/pages/StaticPages'
import { ContactPage } from '@/pages/ContactPage'
import { BookingPage } from '@/pages/BookingPage'
import { TailoredTripsPage } from '@/pages/TailoredTripsPage'
import { AboutOmanPage } from '@/pages/AboutOmanPage'
import { TravelGuidePage } from '@/pages/TravelGuidePage'
import { AdminLoginPage } from '@/pages/admin/AdminLoginPage'
import { AdminToursPage } from '@/pages/admin/AdminToursPage'
import { AdminImagesPage } from '@/pages/admin/AdminImagesPage'
import { AdminPageEditor } from '@/pages/admin/AdminPageEditor'

export default function App() {
  return (
    <Routes>
      <Route
        element={
          <SiteContentProvider>
            <WhatsAppButton />
            <Layout />
          </SiteContentProvider>
        }
      >
        <Route index element={<HomePage />} />
        <Route path="tours" element={<ToursPage />} />
        <Route path="tours/:categorySlug/:tourId" element={<TourDetailPage />} />
        <Route path="tailor-made" element={<TailoredTripsPage />} />
        <Route path="travel-guide" element={<TravelGuidePage />} />
        <Route path="about-oman" element={<AboutOmanPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="visa" element={<VisaPage />} />
        <Route path="rent-car" element={<RentCarPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="book/:categorySlug/:tourId" element={<BookingPage />} />
      </Route>

      <Route
        element={
          <AdminAuthProvider>
            <Outlet />
          </AdminAuthProvider>
        }
      >
        <Route path="admin/login" element={<AdminLoginPage />} />
        <Route
          element={
            <AdminProtectedRoute>
              <AdminLayout />
            </AdminProtectedRoute>
          }
        >
          <Route path="admin" element={<Navigate to="/admin/tours" replace />} />
          <Route path="admin/tours" element={<AdminToursPage />} />
          <Route path="admin/images" element={<AdminImagesPage />} />
          <Route path="admin/pages/:pageSlug" element={<AdminPageEditor />} />
        </Route>
      </Route>
    </Routes>
  )
}
