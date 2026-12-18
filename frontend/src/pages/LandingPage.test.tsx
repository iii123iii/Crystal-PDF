import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import LandingPage from './LandingPage'

describe('LandingPage', () => {
  it('renders hero, toolkit cards, steps, and auth links cleanly', () => {
    const { container } = render(
      <MemoryRouter>
        <LandingPage />
      </MemoryRouter>
    )

    const root = container.firstElementChild as HTMLElement
    expect(root.className).toContain('overflow-x-clip')

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      /Every PDF tool you'll ever need\./i
    )

    const toolTitles = ['Merge', 'Split', 'Compress', 'Protect', 'OCR', 'Convert', 'Annotate', 'Export']
    for (const title of toolTitles) {
      expect(screen.getByText(title)).toBeInTheDocument()
    }

    expect(screen.getByText('Upload')).toBeInTheDocument()
    expect(screen.getByText('Process')).toBeInTheDocument()
    expect(screen.getByText('Download')).toBeInTheDocument()

    const registerLinks = screen.getAllByRole('link', { name: /get started|start for free|create free account/i })
    expect(registerLinks).toHaveLength(3)
    for (const link of registerLinks) {
      expect(link).toHaveAttribute('href', '/register')
    }
  })

  it('uses mobile-safe flex/grid constraints without non-breaking overflow traps', () => {
    const { container } = render(
      <MemoryRouter>
        <LandingPage />
      </MemoryRouter>
    )

    const navInner = container.querySelector('nav > div') as HTMLElement
    const navClasses = navInner.className.split(/\s+/)
    expect(navClasses).toContain('flex-wrap')
    expect(navClasses).toContain('min-h-16')
    expect(navClasses).not.toContain('h-16')

    const toolsGrid = container.querySelector('.dot-grid .grid') as HTMLElement
    expect(toolsGrid.className).toContain('grid-cols-1')
    expect(toolsGrid.className).toContain('min-[380px]:grid-cols-2')
    expect(toolsGrid.className).toContain('sm:grid-cols-4')

    const stepContents = container.querySelectorAll('h3')
    expect(stepContents).toHaveLength(3)
    for (const h3 of stepContents) {
      expect(h3.parentElement?.className).toContain('min-w-0')
      expect(h3.parentElement?.className).toContain('flex-1')
    }
  })

  it('defines the brand color tokens referenced by LandingPage', () => {
    const configSource = readFileSync(resolve(process.cwd(), 'tailwind.config.js'), 'utf8')
    expect(configSource).toContain("400: '#60a5fa'")
    expect(configSource).toContain("500: '#2d62ff'")
    expect(configSource).toContain("600: '#1d4ed8'")
  })
})
