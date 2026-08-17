'use client'

import Link from 'next/link'
import {
  LayoutDashboard,
  Shirt,
  Sparkles,
  ArrowUpRight,
  UserRound,
} from 'lucide-react'

interface MobileNavProps {
  activeNav: string
}

export default function MobileNav({ activeNav }: MobileNavProps) {
  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 h-14 bg-background border-t border-border">
      <div className="flex justify-around items-center px-2">
        <Link href="/" className={`flex flex-col items-center gap-1 text-sm font-medium ${activeNav === 'Dashboard' ? 'text-primary' : 'text-muted-foreground'}`}>
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </Link>
        <Link href="/wardrobe" className={`flex flex-col items-center gap-1 text-sm font-medium ${activeNav === 'Wardrobe' ? 'text-primary' : 'text-muted-foreground'}`}>
          <Shirt size={20} />
          <span>Wardrobe</span>
        </Link>
        <Link href="/outfits" className={`flex flex-col items-center gap-1 text-sm font-medium ${activeNav === 'Outfits' ? 'text-primary' : 'text-muted-foreground'}`}>
          <Sparkles size={20} />
          <span>Outfits</span>
        </Link>
        <Link href="/stylist" className={`flex flex-col items-center gap-1 text-sm font-medium ${activeNav === 'Stylist' ? 'text-primary' : 'text-muted-foreground'}`}>
          <ArrowUpRight size={20} />
          <span>Stylist</span>
        </Link>
        <Link href="/settings/profile" className={`flex flex-col items-center gap-1 text-sm font-medium ${activeNav === 'Profile' ? 'text-primary' : 'text-muted-foreground'}`}>
          <UserRound size={20} />
          <span>Profile</span>
        </Link>
      </div>
    </nav>
  )
}