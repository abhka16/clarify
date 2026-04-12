'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'

type Addon = {
  id: string
  label: string
  costs: Record<string, number>
}

type Vendor = {
  id: string
  name: string
  basePerHead: number
  included: string[]
  notes: string
}

const defaultVendors: Vendor[] = [
  { id: 'v1', name: "Roland's", basePerHead: 145, included: ['bar', 'champagne_toast', 'staffing', 'linens'], notes: 'Full bar included' },
  { id: 'v2', name: 'Bella Vita', basePerHead: 118, included: ['champagne_toast', 'staffing'], notes: 'Bar billed separately' },
  { id: 'v3', name: 'Tuscan Farm Table', basePerHead: 132, included: ['bar_wine_beer', 'staffing', 'linens'], notes: 'Wine & beer only' },
]

const defaultAddons: Addon[] = [
  { id: 'bar', label: 'Full open bar', costs: { v1: 0, v2: 38, v3: 28 } },
  { id: 'champagne_tower', label: 'Champagne tower', costs: { v1: 12, v2: 12, v3: 12 } },
  { id: 'ice_cream_bar', label: 'Ice cream bar', costs: { v1: 14, v2: 14, v3: 14 } },
  { id: 'late_night', label: 'Late night snacks', costs: { v1: 16, v2: 16, v3: 16 } },
]

export default function ComparePage() {
  const router = useRouter()
  const [userEmail, setUserEmail] = useState<string | null>(null)
  const [vendors] = useState<Vendor[]>(defaultVendors)
  const [addons] = useState<Addon[]>(defaultAddons)
  const [selected, setSelected] = useState<Set<string>>(new Set(['bar', 'champagne_tower', 'ice_cream_bar']))
  const [guests, setGuests] = useState(80)

 useEffect(() => {
  const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
    if (session?.user?.email) setUserEmail(session.user.email)
  })
  supabase.auth.getSession().then(({ data: { session } }) => {
    if (session?.user?.email) setUserEmail(session.user.email)
  })
  return () => subscription.unsubscribe()
}, [])

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    router.push('/login')
  }

  const toggleAddon = (id: string) => {
    setSelected(prev => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  const calcTotal = (vendor: Vendor) => {
    let pp = vendor.basePerHead
    addons.forEach(a => {
      if (selected.has(a.id)) pp += (a.costs[vendor.id] ?? 0)
    })
    return { pp, total: pp * guests }
  }

  const totals = vendors.map(v => ({ ...v, ...calcTotal(v) }))
  const bestId = [...totals].sort((a, b) => a.total - b.total)[0].id

  return (
    <main className="min-h-screen bg-white">
      <nav className="border-b border-gray-100 px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-xl font-semibold tracking-tight">Clarify</Link>
        <div className="flex items-center gap-4">
          {userEmail && <span className="text-sm text-gray-400">{userEmail}</span>}
          <button onClick={handleSignOut} className="text-sm text-gray-500 hover:text-gray-900">Sign out</button>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-6 py-10">
        <h1 className="text-2xl font-semibold text-gray-900 mb-1">Your comparison</h1>
        <p className="text-gray-500 text-sm mb-8">Select the add-ons you want included across all vendors.</p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
          {addons.map(a => (
            <button
              key={a.id}
              onClick={() => toggleAddon(a.id)}
              className={`p-3 rounded-xl border text-left text-sm transition-colors ${selected.has(a.id) ? 'border-gray-900 bg-gray-50' : 'border-gray-200 text-gray-400'}`}
            >
              <div className={`font-medium mb-1 ${selected.has(a.id) ? 'text-gray-900' : 'text-gray-400'}`}>{a.label}</div>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4 mb-10">
          <span className="text-sm text-gray-500">Guests</span>
          <input type="range" min={20} max={300} step={5} value={guests} onChange={e => setGuests(Number(e.target.value))} className="w-48" />
          <span className="text-sm font-medium">{guests}</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {totals.map(v => (
            <div key={v.id} className={`p-6 rounded-xl border ${v.id === bestId ? 'border-gray-900' : 'border-gray-200'}`}>
              {v.id === bestId && <div className="text-xs bg-gray-900 text-white inline-block px-2 py-0.5 rounded-full mb-3">Best value</div>}
              <div className="font-medium text-gray-900 mb-1">{v.name}</div>
              <div className="text-sm text-gray-400 mb-4">{v.notes}</div>
              <div className="text-3xl font-semibold text-gray-900">${v.pp.toFixed(0)}<span className="text-base font-normal text-gray-400">/pp</span></div>
              <div className="text-sm text-gray-500 mt-1">${v.total.toLocaleString()} total</div>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}