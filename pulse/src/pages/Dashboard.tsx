
function Dashboard() {
  const dashboardTitle = 'Dashboard Overview'
  const description = 'Understanding public sentiment through real-time social data.'

  // Sample sentiment data
  const positivePosts = 750
  const negativePosts = 250
  const neutralPosts = 250

  // Exercise A: Calculate total posts
  const totalPosts = positivePosts + negativePosts + neutralPosts

  // Exercise B: Calculate positive sentiment percentage
  const positivePercentage =
    totalPosts > 0 ? (positivePosts / totalPosts) * 100 : 0

  return (
    <main className="flex-1 p-8">
      <h2 className="text-3xl font-bold text-pulse-text">
        {dashboardTitle}
      </h2>

      <p className="mt-2 text-pulse-muted">
        {description}
      </p>

      <p className="mt-4 text-sentiment-positive">
        System Online
      </p>

      <section className="mt-8">
        <h3 className="text-xl font-semibold">
          Sentiment Overview
        </h3>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

          {/* Total Posts */}
          <div className="rounded-lg border border-pulse-border bg-pulse-surface p-6">
            <p className="text-pulse-muted">
              Total Posts
            </p>

            <p className="mt-2 text-3xl font-bold">
              {totalPosts.toLocaleString()}
            </p>
          </div>

          {/* Positive Sentiment */}
          <div className="rounded-lg border border-pulse-border bg-pulse-surface p-6">
            <p className="text-pulse-muted">
              Positive
            </p>

            <p className="mt-2 text-3xl font-bold text-sentiment-positive">
              {positivePosts.toLocaleString()}
            </p>

            {/* Exercise C: Display positive percentage */}
            <p className="mt-2 text-sm text-pulse-muted">
              {positivePercentage.toFixed(1)}% of total posts
            </p>
          </div>

          {/* Negative Sentiment */}
          <div className="rounded-lg border border-pulse-border bg-pulse-surface p-6">
            <p className="text-pulse-muted">
              Negative
            </p>

            <p className="mt-2 text-3xl font-bold text-sentiment-negative">
              {negativePosts.toLocaleString()}
            </p>
          </div>

          {/* Neutral Sentiment */}
          <div className="rounded-lg border border-pulse-border bg-pulse-surface p-6">
            <p className="text-pulse-muted">
              Neutral
            </p>

            <p className="mt-2 text-3xl font-bold text-sentiment-neutral">
              {neutralPosts.toLocaleString()}
            </p>
          </div>

        </div>

        <p className="mt-4 text-sm text-pulse-muted">
          Demonstration data — not live results.
        </p>
      </section>
    </main>
  )
}

export default Dashboard
