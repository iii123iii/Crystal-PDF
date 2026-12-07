import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import LandingPage from './LandingPage'

function renderLandingPage() {
  return render(
    <MemoryRouter>
      <LandingPage />
    </MemoryRouter>
  )
}

describe('LandingPage mobile responsiveness and navigation', () => {
  it('renders core landmarks, hero, all 8 tools, 3 steps, and footer', () => {
    const { container } = renderLandingPage()

    expect(screen.getByRole('navigation', { name: /primary/i })).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      /Every\s*PDF tool\s*you'll ever\s*need\./i
    )

    for (const tool of ['Merge', 'Split', 'Compress', 'Protect', 'OCR', 'Convert', 'Annotate', 'Export']) {
      expect(screen.getByText(tool)).toBeInTheDocument()
    }

    expect(screen.getByText('Step 01')).toBeInTheDocument()
    expect(screen.getByText('Step 02')).toBeInTheDocument()
    expect(screen.getByText('Step 03')).toBeInTheDocument()

    const rootWrapper = container.firstElementChild as HTMLElement
    expect(rootWrapper.className).toContain('overflow-x-clip')
  })

  it('toggles the mobile navigation drawer and closes it when selecting links', async () => {
    const user = userEvent.setup()
    renderLandingPage()

    const toggleButton = screen.getByRole('button', { name: /toggle navigation menu/i })
    expect(toggleButton).toHaveAttribute('aria-expanded', 'false')
    expect(toggleButton).toHaveAttribute('aria-controls', 'mobile-nav-menu')
    expect(document.getElementById('mobile-nav-menu')).not.toBeInTheDocument()

    await user.click(toggleButton)
    expect(toggleButton).toHaveAttribute('aria-expanded', 'true')

    const mobileMenu = document.getElementById('mobile-nav-menu')
    expect(mobileMenu).toBeInTheDocument()
    expect(mobileMenu).toHaveTextContent('Toolkit')
    expect(mobileMenu).toHaveTextContent('How it works')
    expect(mobileMenu).toHaveTextContent('Sign in')
    expect(mobileMenu).toHaveTextContent('Start for free')

    const toolkitMobileLink = mobileMenu!.querySelector('a[href="#tools"]') as HTMLAnchorElement
    await user.click(toolkitMobileLink)
    expect(toggleButton).toHaveAttribute('aria-expanded', 'false')
    expect(document.getElementById('mobile-nav-menu')).not.toBeInTheDocument()

    // Reopen and verify closing via the How it works anchor
    await user.click(toggleButton)
    expect(toggleButton).toHaveAttribute('aria-expanded', 'true')
    const howItWorksLink = document
      .getElementById('mobile-nav-menu')!
      .querySelector('a[href="#how-it-works"]') as HTMLAnchorElement
    await user.click(howItWorksLink)
    expect(toggleButton).toHaveAttribute('aria-expanded', 'false')
  })

  it('uses mobile-first responsive grid, stacked CTAs, and accessible footer layout', () => {
    const { container } = renderLandingPage()

    const toolsSection = container.querySelector('#tools')
    expect(toolsSection).toBeInTheDocument()
    const toolsGrid = toolsSection?.querySelector('.grid')
    expect(toolsGrid?.className).toContain('grid-cols-1')
    expect(toolsGrid?.className).toContain('min-[420px]:grid-cols-2')
    expect(toolsGrid?.className).toContain('lg:grid-cols-4')

    const startButtons = screen.getAllByRole('link', { name: /start for free/i })
    expect(startButtons[0]).toHaveAttribute('href', '/register')
    expect(startButtons[0].className).toContain('w-full')
    expect(startButtons[0].className).toContain('sm:w-auto')

    const signInWorkspace = screen.getByRole('link', { name: /sign in to workspace/i })
    expect(signInWorkspace).toHaveAttribute('href', '/login')
    expect(signInWorkspace.className).toContain('w-full')
    expect(signInWorkspace.className).toContain('sm:w-auto')

    const createAccount = screen.getByRole('link', { name: /create free account/i })
    expect(createAccount).toHaveAttribute('href', '/register')
    expect(createAccount.className).toContain('w-full')
    expect(createAccount.className).toContain('sm:w-auto')

    const footer = screen.getByRole('contentinfo')
    expect(footer.firstElementChild?.className).toContain('flex-col')
    expect(footer.firstElementChild?.className).toContain('sm:flex-row')
  })

  it('includes fluid responsive prism sizing and reduced-motion rules', () => {
    const { container } = renderLandingPage()
    const styleEl = container.querySelector('style')
    expect(styleEl?.textContent).toContain('clamp(160px, 44vw, 340px)')
    expect(styleEl?.textContent).toContain('prefers-reduced-motion: reduce')
  })
})
