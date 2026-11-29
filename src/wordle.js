// Evaluate letters while correctly handling repeated letters in the solution.
export function evaluateGuess(guess, solution) {
  const result = Array(5).fill('absent')
  const remaining = solution.split('')

  // First pass: mark exact-position matches.
  for (let i = 0; i < 5; i += 1) {
    if (guess[i] === solution[i]) {
      result[i] = 'correct'
      remaining[i] = null
    }
  }

  // Second pass: mark letters that occur elsewhere, without over-counting duplicates.
  for (let i = 0; i < 5; i += 1) {
    if (result[i] === 'correct') continue
    const foundAt = remaining.indexOf(guess[i])
    if (foundAt !== -1) {
      result[i] = 'present'
      remaining[foundAt] = null
    }
  }
  return result
}

export const SOLUTIONS = ['CRANE', 'PLANT', 'BRICK', 'SHARE', 'MOUSE']
export const KEY_ROWS = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM']
