'use client'

import { usePathname } from 'next/navigation'
import { useState } from 'react'
import Link from 'next/link'
import {
  LayoutDashboard,
  Shirt,
  Sparkles,
  CalendarDays,
  BarChart3,
  Heart,
  UserRound,
  CircleHelp,
  Archive,
  ChevronDown,
  Search,
  Plus,
  X,
  ArrowUpRight,
} from 'lucide-react'
import MobileNav from './MobileNav'

export default function ApplicationShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  // Determine active nav based on pathname
  const getActiveNav = (pathname: string): string => {
    if (pathname === '/') return 'Dashboard'
    if (pathname.startsWith('/wardrobe')) return 'Wardrobe'
    if (pathname.startsWith('/outfits')) return 'Outfits'
    if (pathname.startsWith('/planner')) return 'Planner'
    if (pathname.startsWith('/analytics')) return 'Analytics'
    if (pathname.startsWith('/wishlist')) return 'Wishlist'
    if (pathname.startsWith('/settings')) return 'Preferences'
    return 'Dashboard' // default
  }

  const activeNav = getActiveNav(pathname)

  // State for shell UI
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('All items')
  const [saved, setSaved] = useState(false)

  // Mock wardrobe items count (in a real app, this would come from state or props)
  const [items, setItems] = useState([]) // This would be populated from actual data

  const navItems = [
    { label: 'Dashboard', icon: LayoutDashboard, href: '/' },
    { label: 'Wardrobe', icon: Shirt, href: '/wardrobe' },
    { label: 'Outfits', icon: Sparkles, href: '/outfits' },
    { label: 'Planner', icon: CalendarDays, href: '/planner' },
    { label: 'Analytics', icon: BarChart3, href: '/analytics' },
    { label: 'Wishlist', icon: Heart, href: '/wishlist' },
    { label: 'Preferences', icon: UserRound, href: '/settings/preferences' },
  ]

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-border bg-sidebar px-5 py-6 lg:flex">
        <div className="flex items-center gap-3 px-2">
          <div className="grid size-9 place-items-center rounded-xl bg-primary text-primary-foreground">
            <Shirt size={18} />
          </div>
          <div>
            <p className="font-serif text-lg leading-none">WardrobeOS</p>
            <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              Personal edition
            </p>
          </div>
        </div>

        <div className="mt-14 px-2 text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
          Workspace
        </div>

        <nav className="mt-3 flex flex-col gap-1">
          {navItems.map(({ label, icon: Icon, href }) => (
            <Link key={label} href={href} className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${activeNav === label ? 'bg-accent text-accent-foreground' : 'text-muted-foreground hover:bg-accent/60 hover:text-foreground'}`}>
              <Icon size={17} strokeWidth={1.8} />
              {label}
              {label === 'Analytics' && (
                <span className="ml-auto rounded-full bg-primary px-1.5 py-0.5 text-[9px] text-primary-foreground">
                  New
                </span>
              )}
            </Link>
          ))}
        </nav>

        <div className="mt-auto rounded-xl border border-border bg-card p-4">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-medium">Your wardrobe</p>
              <p className="mt-1 text-2xl font-serif">{items.length > 0 ? items.length * 42 : 0}</p>
            </div>
            <Archive size={17} className="text-muted-foreground" />
          </div>
          <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-muted">
            <div className="h-full w-[68%] rounded-full bg-primary" />
          </div>
          <p className="mt-2 text-[11px] text-muted-foreground">68% of your closet is catalogued</p>
        </div>

        <button className="mt-5 flex items-center gap-3 px-3 text-sm text-muted-foreground hover:text-foreground">
          <CircleHelp size={17} />
          Help center
        </button>
      </aside>

      {/* Main Content Area */}
      <section className="min-w-0 flex-1">
        {/* Mobile Top Nav (hidden on lg+) */}
        <header className="lg:hidden flex h-14 items-center justify-between border-b border-border px-4">
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                // In a real implementation, this would toggle a sidebar
                // For now, we'll just navigate to dashboard
              }}
              className="p-2 rounded-lg hover:bg-muted"
            >
              <LayoutDashboard size={20} />
            </button>
            <div className="flex-1 text-center">
              <p className="font-serif text-xl">{activeNav}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              aria-label="Search"
              className="p-2 rounded-lg hover:bg-muted"
            >
              <Search size={20} />
            </button>
            <button
              aria-label="Notifications"
              className="p-2 rounded-lg hover:bg-muted"
            >
              <Heart size={20} />
            </button>
            <button
              aria-label="Profile"
              className="p-2 rounded-lg hover:bg-muted"
            >
              <UserRound size={20} />
            </button>
          </div>
        </header>

        {/* Desktop Header */}
        <header className="hidden lg:flex h-20 items-center justify-between border-b border-border px-5">
          <div className="flex items-center gap-3">
            <div className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground">
              <Shirt size={15} />
            </div>
            <span className="font-serif">WardrobeOS</span>
          </div>
          <div className="hidden text-sm text-muted-foreground lg:block">{activeNav} <span className="px-2 text-border">/</span> <span className="text-foreground">Collection</span></div>
          <div className="flex items-center gap-3">
            <button
              aria-label="Saved items"
              onClick={() => setSaved(!saved)}
              className={`relative grid size-9 place-items-center rounded-full border border-border ${saved ? 'bg-accent' : 'bg-card'}`}
            >
              <Heart size={16} fill={saved ? 'currentColor' : 'none'} />
            </button>
            <button aria-label="Profile" className="grid size-9 place-items-center rounded-full bg-muted">
              <UserRound size={16} />
            </button>
          </div>
        </header>

        {/* Main Content */}
        <div className="mx-auto max-w-7xl px-5 py-8 md:px-10 md:py-12">
          {children}
        </div>
      </section>

      {/* Mobile Bottom Nav */}
      <MobileNav activeNav={activeNav} />
    </div>
  )
}