
function DashboardIntro() {
  const dashboardTitle = 'Dashboard Overview'
  const description =
    'Understanding public sentiment through real-time social data.'

  return (
    <section>
      <h2 className="text-3xl font-bold text-pulse-text">
        {dashboardTitle}
      </h2>

      <p className="mt-2 text-pulse-muted">
        {description}
      </p>

      <p className="mt-4 text-sentiment-positive">
        System Online
      </p>
    </section>
  )
}

export default DashboardIntro
