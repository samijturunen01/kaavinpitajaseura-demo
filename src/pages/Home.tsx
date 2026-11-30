import { Hero } from '../components/home/Hero'
import { ThreeKeys } from '../components/home/ThreeKeys'
import { Season } from '../components/home/Season'
import { Membership } from '../components/home/Membership'
import { Archive } from '../components/home/Archive'
import { JoinBand } from '../components/ui/Blocks'

export function Home() {
  return (
    <>
      <Hero />
      <ThreeKeys />
      <Season />
      <Membership />
      <Archive />
      <JoinBand location="home" />
    </>
  )
}
