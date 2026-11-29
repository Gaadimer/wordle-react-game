import React from 'react'
import Row from './Row.jsx'

export default function GameBoard({ guesses, currentGuess, evaluations }) {
  return (
    <section className="board" aria-label="Wordle game board">
      {Array.from({ length: 6 }, (_, index) => (
        <Row
          key={index}
          guess={guesses[index] ?? (index === guesses.length ? currentGuess : '')}
          evaluation={evaluations[index] ?? []}
          active={index === guesses.length}
        />
      ))}
    </section>
  )
}