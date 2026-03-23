'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'

const navItems = [
  {
    label: 'A PROPOS',
    children: [
      { label: 'Majlis al-Fatih', href: '/majlis-al-fatih' },
      { label: 'Ustadh Abdullah Gallant', href: '/ustadh-abdullah-gallant' },
      { label: 'Autres enseignants', href: '/autres-enseignants' },
      { label: 'Nous contacter', href: '/nous-contacter' },
    ],
  },
  {
    label: 'COURS',
    children: [{ label: 'Cours en français', href: '/cours' }],
  },
  {
    label: 'SERVICES',
    children: [
      { label: 'Q&R Malikiyyah', href: '/services/qr-malikiyyah' },
      { label: 'Demander une fatwa', href: '/services/demander-une-fatwa' },
      { label: 'Zakat, fidyah, kaffarah…', href: '/services/zakat-fidyah-kaffarah' },
      { label: 'Instituts francophones', href: '/instituts-francophones' },
    ],
  },
]

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)

  return (
    <header className="sticky top-0 z-50 bg-[#c89361]   shadow-sm">
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-20">
        {/* Logo */}
        <Link href="/" className="flex-shrink-0" onClick={() => setMobileOpen(false)}>
          <Image
            src="/images/logo-png_2.png"
            alt="Majlis al-Fatih"
            width={160}
            height={60}
            className="h-14 w-auto object-contain"
            priority
          />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <div key={item.label} className="relative group">
              <button className="font-heading text-sm font-semibold tracking-wide text-white px-4 py-2 rounded hover:text-accent transition-colors uppercase">
                {item.label}
                <span className="ml-1 text-xs">▾</span>
              </button>
              <div className="absolute top-full left-0 mt-1 bg-white border border-[#e5e5e5] rounded shadow-lg py-1 min-w-52 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                {item.children.map((child) => (
                  <Link
                    key={child.href}
                    href={child.href}
                    className="block px-4 py-2.5 text-sm text-[#4f4f4e] hover:bg-[#f8f8f8] hover:text-accent font-body transition-colors"
                  >
                    {child.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 text-[#3f3f3f]"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menu"
        >
          {mobileOpen ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-[#c89361] border-t  px-4 pb-4">
          {navItems.map((item) => (
            <div key={item.label}>
              <button
                className="w-full text-left font-heading text-sm font-semibold tracking-wide text-white py-3 flex justify-between items-center uppercase"
                onClick={() => setOpenDropdown(openDropdown === item.label ? null : item.label)}
              >
                {item.label}
                <span className="text-xs">{openDropdown === item.label ? '▴' : '▾'}</span>
              </button>
              {openDropdown === item.label && (
                <div className="pl-4 border-l-2 border-accent mb-2">
                  {item.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className="block py-2 text-sm text-[#4f4f4e] hover:text-accent font-body"
                      onClick={() => setMobileOpen(false)}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </header>
  )
}
