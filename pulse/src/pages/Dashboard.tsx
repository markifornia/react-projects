
import DashboardIntro from '../components/dashboard/DashboardIntro'
import SentimentOverview from '../components/dashboard/SentimentOverview'
import DashboardNotice from '../components/dashboard/DashboardNotice'

function Dashboard() {
  return (
    <main className="flex-1 p-8">
      <DashboardIntro />
      <SentimentOverview />
      <DashboardNotice />
    </main>
  )
}

export default Dashboard
