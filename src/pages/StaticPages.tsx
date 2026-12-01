import { useTranslation } from 'react-i18next'
import { ContentPage } from '@/components/ContentPage'
import { staticPages } from '@/data/tours'

export function AboutPage() {
  const { t } = useTranslation()
  return <ContentPage title={t('pages.about')} body={staticPages.about} heroKey="about" />
}

export function VisaPage() {
  const { t } = useTranslation()
  return <ContentPage title={t('pages.visa')} body={staticPages.visa} heroKey="visa" />
}

export function RentCarPage() {
  const { t } = useTranslation()
  return <ContentPage title={t('pages.rentCar')} body={staticPages.rentCar} heroKey="rentCar" />
}
