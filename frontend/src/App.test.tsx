import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import App from './App.tsx'

test('shows the product name', () => {
  render(<App />)

  const heading = screen.getByRole('heading', { level: 1 })
  expect(heading.textContent).toBe('ThervuTholan')
})
