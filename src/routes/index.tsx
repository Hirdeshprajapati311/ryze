import IntroSection from '@/components/IntroSection'
import WallOfLove from '@/components/WallOfLove'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: App,
})

function App() {
  return (
    <>
      <IntroSection />
      <WallOfLove/>
    </>
  )
}
