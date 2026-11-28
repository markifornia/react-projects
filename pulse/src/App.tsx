import Header from './components/layout/Header'
import Dashboard from './pages/Dashboard'
import Footer from './components/layout/Footer'

function App() {
  return (
    <div className="flex min-h-screen flex-col bg-pulse-background text-pulse-text">
      <Header />
      <Dashboard />
      <Footer />
    </div>
  )
}

export default App
