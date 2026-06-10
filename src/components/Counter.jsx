import { useState } from 'react'

function Counter() {
  const [score, setScore] = useState(0)

  return (
    <section className="counter">
      <h2>Student Score: {score}</h2>

      <button onClick={() => setScore(score + 1)}>
  Increase
</button>

<button onClick={() => setScore(score > 0 ? score - 1 : 0)}>
  Decrease
</button>

<button onClick={() => setScore(0)}>
  Reset
</button>
    </section>
  )
}

export default Counter