import React from 'react'

export default function GameOver({ status, solution, onRestart }) {
  if (status === 'IN_PROGRESS') return null
  const won = status === 'WON'
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="result-title">
      <div className="modal">
        <h2 id="result-title">{won ? 'Brilliant!' : 'Game over'}</h2>
        <p>{won ? 'You found the word!' : 'The correct word was:'}</p>
        <strong className="answer">{solution}</strong>
        <button className="restart" onClick={onRestart}>Play again</button>
      </div>
    </div>
  )
}