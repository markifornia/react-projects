
function DashboardNotice() {
  const dashboardTitle = 'Data Transparency'
  const description =
    'Pulse currently displays demonstration data. Live sentiment analysis will be available in a future release.'

  return (
    <section>
      <h2 className="mt-8 rounded-lg border border-pulse-border bg-pulse-surface p-6">
        {dashboardTitle}
      </h2>

      <p className="mt-2 text-pulse-muted">
        {description}
      </p>

    </section>
  )
}

export default DashboardNotice