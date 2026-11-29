import React, { useCallback, useEffect, useMemo, useState } from 'react'
import GameBoard from './components/GameBoard.jsx'
import Keyboard from './components/Keyboard.jsx'
import GameOver from './components/GameOver.jsx'
import { evaluateGuess, SOLUTIONS } from './wordle.js'

const initialSolution = () => 'CRANE' // Fixed answer makes the required walkthrough easy to demonstrate

export default function App() {
  const [solutionWord, setSolutionWord] = useState(initialSolution)
  const [currentGuess, setCurrentGuess] = useState('')
  const [pastGuesses, setPastGuesses] = useState([])
  const [gameStatus, setGameStatus] = useState('IN_PROGRESS')
  const [message, setMessage] = useState('')

  const evaluations = useMemo(
    () => pastGuesses.map(guess => evaluateGuess(guess, solutionWord)),
    [pastGuesses, solutionWord]
  )

  const keyStatuses = useMemo(() => {
    const priority = { absent: 1, present: 2, correct: 3 }
    const statuses = {}
    pastGuesses.forEach(guess => {
      const result = evaluateGuess(guess, solutionWord)
      guess.split('').forEach((letter, index) => {
        const next = result[index]
        if (!statuses[letter] || priority[next] > priority[statuses[letter]]) {
          statuses[letter] = next
        }
      })
    })
    return statuses
  }, [pastGuesses, solutionWord])

  const handleKey = useCallback((key) => {
    if (gameStatus !== 'IN_PROGRESS') return
    setMessage('')

    if (key === 'BACKSPACE' || key === 'Backspace') {
      setCurrentGuess(value => value.slice(0, -1))
      return
    }

    if (key === 'ENTER' || key === 'Enter') {
      if (currentGuess.length !== 5) {
        setMessage('Please enter 5 letters.')
        return
      }
      const nextGuesses = [...pastGuesses, currentGuess]
      setPastGuesses(nextGuesses)
      setCurrentGuess('')
      if (currentGuess === solutionWord) setGameStatus('WON')
      else if (nextGuesses.length === 6) setGameStatus('LOST')
      return
    }

    if (/^[a-zA-Z]$/.test(key)) {
      setCurrentGuess(value => value.length < 5 ? value + key.toUpperCase() : value)
    }
  }, [currentGuess, gameStatus, pastGuesses, solutionWord])

  useEffect(() => {
    const onKeyDown = event => {
      if (event.key === 'Backspace' || event.key === 'Enter' || /^[a-zA-Z]$/.test(event.key)) {
        event.preventDefault()
        handleKey(event.key)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [handleKey])

  function restartGame() {
    let next = initialSolution()
    if (SOLUTIONS.length > 1) {
      while (next === solutionWord) next = initialSolution()
    }
    setSolutionWord(next)
    setCurrentGuess('')
    setPastGuesses([])
    setGameStatus('IN_PROGRESS')
    setMessage('')
  }

  return (
    <main className="app">
      <header className="header">
        <div className="header-spacer" />
        <h1>WORDLE</h1>
        <div className="header-note">REACT EDITION</div>
      </header>
      <p className="subtitle">Guess the hidden five-letter word in six tries.</p>
      <GameBoard guesses={pastGuesses} currentGuess={currentGuess} evaluations={evaluations} />
      <div className="message" aria-live="polite">{message}</div>
      <Keyboard statuses={keyStatuses} onKey={handleKey} />
      <footer className="footer">A simple word puzzle built with React</footer>
      <GameOver status={gameStatus} solution={solutionWord} onRestart={restartGame} />
    </main>
  )
}