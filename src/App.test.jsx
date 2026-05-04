import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('Portfolio platform', () => {
  it('filters projects from the search input', () => {
    render(<App />)

    fireEvent.change(screen.getByLabelText(/search projects/i), {
      target: { value: 'project 2' },
    })

    expect(screen.getByText('Project 2')).toBeInTheDocument()
    expect(screen.queryByText('Project 1')).not.toBeInTheDocument()
    expect(screen.getByText('1 result')).toBeInTheDocument()
  })

  it('adds a new project from the form', () => {
    render(<App />)

    fireEvent.change(screen.getByLabelText(/title/i), {
      target: { value: 'Civic App' },
    })
    fireEvent.change(screen.getByLabelText(/description/i), {
      target: {
        value: 'A clean app for reporting community issues.',
      },
    })
    fireEvent.click(screen.getByRole('button', { name: /^add$/i }))

    expect(screen.getByText('Civic App')).toBeInTheDocument()
    expect(
      screen.getByText('A clean app for reporting community issues.'),
    ).toBeInTheDocument()
  })
})
