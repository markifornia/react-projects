import { useState } from 'react'

function SentimentControls() {
  const [positive, setPositive] = useState(45)
  const [negative, setNegative] = useState(25)
  const [neutral, setNeutral] = useState(30)

const total = positive + negative + neutral

const positivePercentage = total > 0
  ? (positive / total) * 100
  : 0

const negativePercentage = total > 0
  ? (negative / total) * 100
  : 0

const neutralPercentage = total > 0
  ? (neutral / total) * 100
  : 0

function resetSentiment() {
  setPositive(45)
  setNegative(25)
  setNeutral(30)
}

  return (
    <section className="rounded-lg border p-6">
      <h2 className="mb-4 text-xl font-semibold">
        Sentiment Controls
      </h2>

      <p className="mb-4 font-semibold">
        Total responses: {total}
      </p>

      <p className="mb-4 text-green-600">
        Positive responses: {positive}
        ({positivePercentage.toFixed(1)}%)
      </p>

      <p className="mb-4 text-red-600">
        Negative responses: {negative}
        ({negativePercentage.toFixed(1)}%)
      </p>

      <p className="mb-4 text-gray-500">
        Neutral responses: {neutral}
        ({neutralPercentage.toFixed(1)}%)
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

    <button
      className="rounded bg-blue-600 px-4 py-2 text-white"
      onClick={resetSentiment}
    >
      Reset Sentiment
    </button>

    </div>

    </section>
  )
}

export default SentimentControls