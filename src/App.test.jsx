import { fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import App from './App'

describe('Portfolio platform', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('filters projects from the search input', () => {
    render(<App />)

    fireEvent.change(screen.getByLabelText(/search projects/i), {
      target: { value: 'project 2' },
    })

    expect(screen.getByText('Project 2')).toBeInTheDocument()
    expect(screen.queryByText('Project 1')).not.toBeInTheDocument()
    expect(screen.getByText('1 result')).toBeInTheDocument()
  })

  it('clears the search input', () => {
    render(<App />)

    const searchInput = screen.getByLabelText(/search projects/i)
    fireEvent.change(searchInput, {
      target: { value: 'project 2' },
    })
    fireEvent.click(screen.getByRole('button', { name: /clear/i }))

    expect(searchInput).toHaveValue('')
    expect(screen.getByText('Project 1')).toBeInTheDocument()
    expect(screen.getByText('Project 2')).toBeInTheDocument()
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

  it('loads saved projects from local storage', () => {
    localStorage.setItem(
      'portfolio-projects',
      JSON.stringify([
        {
          id: 'saved-project',
          title: 'Saved Project',
          description: 'This project was saved in the browser.',
        },
      ]),
    )

    render(<App />)

    expect(screen.getByText('Saved Project')).toBeInTheDocument()
    expect(
      screen.getByText('This project was saved in the browser.'),
    ).toBeInTheDocument()
  })
})
