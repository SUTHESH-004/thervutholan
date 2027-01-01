import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

// Clear the page after each test so tests do not affect each other.
afterEach(cleanup)
