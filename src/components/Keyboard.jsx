import React from 'react'
import { KEY_ROWS } from '../wordle.js'

export default function Keyboard({ statuses, onKey }) {
  return (
    <section className="keyboard" aria-label="On-screen keyboard">
      {KEY_ROWS.map((row, rowIndex) => (
        <div className="key-row" key={rowIndex}>
          {rowIndex === 2 && <button className="key wide" onClick={() => onKey('ENTER')}>ENTER</button>}
          {row.split('').map(letter => (
            <button
              key={letter}
              className={`key ${statuses[letter] || ''}`}
              onClick={() => onKey(letter)}
              aria-label={letter}
            >{letter}</button>
          ))}
          {rowIndex === 2 && <button className="key wide" onClick={() => onKey('BACKSPACE')} aria-label="Backspace">⌫</button>}
        </div>
      ))}
    </section>
  )
}