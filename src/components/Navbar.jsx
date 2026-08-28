import { useEffect, useState } from 'react'
import { Menu, X, Download } from 'lucide-react'
import { navLinks } from '../data/nav'
import { profile } from '../data/profile'
import Button from './ui/Button'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-base-900/80 backdrop-blur-md border-b border-base-600/60'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav className="mx-auto max-w-[1280px] px-6 lg:px-10 h-16 flex items-center justify-between">
        <a
          href="#home"
          className="font-display font-semibold text-lg text-white tracking-tight"
        >
          {profile.name}
        </a>

        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="relative text-sm text-light-100/75 hover:text-white transition-colors group"
              >
                {link.label}
                <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-accent-gradient transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <Button href={profile.resumeUrl} variant="primary" icon={Download} className="!px-4 !py-2 text-xs">
            Download Resume
          </Button>
        </div>

        <button
          className="md:hidden text-light-100"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden bg-base-900/95 backdrop-blur-md border-t border-base-600/60 px-6 py-6">
          <ul className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="text-base text-light-100/85 hover:text-accent-cyan transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <Button
            href={profile.resumeUrl}
            variant="primary"
            icon={Download}
            className="mt-6 w-full"
          >
            Download Resume
          </Button>
        </div>
      )}
    </header>
  )
}
