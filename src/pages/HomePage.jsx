import Footer from '../components/layout/Footer'
import Header from '../components/layout/Header'
import ActiveMissions from '../components/home/ActiveMissions'
import Hero from '../components/home/Hero'
import PriorityQueue from '../components/home/PriorityQueue'
import ResearcherProfile from '../components/home/ResearcherProfile'
import StatsRow from '../components/home/StatsRow'

export default function HomePage() {
  return (
    <div className="min-h-svh bg-page bg-dot-grid text-white">
      <div className="mx-auto w-full max-w-[1180px] px-5 sm:px-8">
        <Header />
        <main className="pb-4">
          <Hero />
          <StatsRow />
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
            <div>
              <PriorityQueue />
              <ActiveMissions />
            </div>
            <ResearcherProfile />
          </div>
        </main>
        <Footer />
      </div>
    </div>
  )
}
