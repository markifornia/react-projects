import { useState } from 'react'

function SentimentControls() {
  const [positive, setPositive] = useState(45)
  const [negative, setNegative] = useState(25)
  const [neutral, setNeutral] = useState(30)

  return (
    <section className="rounded-lg border p-6">
      <h2 className="mb-4 text-xl font-semibold">
        Sentiment Controls
      </h2>

      <p className="mb-4">
        Positive responses: {positive}
      </p>

      <p className="mb-4">
        Negative responses: {negative}
      </p>

      <p className="mb-4">
        Neutral responses: {neutral}
      </p>

    <div className="flex flex-wrap gap-3">
    <button
        className="rounded bg-green-600 px-4 py-2 text-white"
        onClick={() => setPositive(prev => prev + 1)}
    >
        Add Positive Response
    </button>

    <button
        className="rounded bg-red-600 px-4 py-2 text-white"
        onClick={() => setNegative(prev => prev + 1)}
    >
        Add Negative Response
    </button>

    <button
        className="rounded bg-gray-600 px-4 py-2 text-white"
        onClick={() => setNeutral(prev => prev + 1)}
    >
        Add Neutral Response
    </button>
    </div>

    </section>
  )
}

export default SentimentControls