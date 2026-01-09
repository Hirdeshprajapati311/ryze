import IntroSection from '@/components/IntroSection'
import PromoGallery from '@/components/PromoGallery'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: App,
})

function App() {
  return (
    <>
      <IntroSection />
      <PromoGallery/>
    </>
  )
}
