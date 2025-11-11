import { describe, it, expect } from 'vitest'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen } from '@testing-library/react'
import App from '../App'

describe('App', () => {
  it('renders title and table headers', async () => {
    const qc = new QueryClient()
    render(
      <QueryClientProvider client={qc}>
        <App />
      </QueryClientProvider>
    )
    expect(await screen.findByText(/Mini Workboard/i)).toBeInTheDocument()
    expect(await screen.findByText(/Title/i)).toBeInTheDocument()
  })
})
