import { useState } from 'react'
import RoomCard from '../components/RoomCard'
import { ROOMS } from '../utils/calculatePrice'
import { SlidersHorizontal } from 'lucide-react'

const FILTERS = ['All', 'Standard', 'Suite', 'Villa']

export default function Rooms() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [sortBy, setSortBy] = useState('featured')
  const [maxPrice, setMaxPrice] = useState(2000)

  const filtered = ROOMS.filter(r => {
    if (maxPrice < r.price) return false
    if (activeFilter === 'All') return true
    if (activeFilter === 'Standard') return r.price <= 300
    if (activeFilter === 'Suite') return r.name.toLowerCase().includes('suite')
    if (activeFilter === 'Villa') return r.name.toLowerCase().includes('villa')
    return true
  }).sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price
    if (sortBy === 'price-desc') return b.price - a.price
    return 0
  })

  return (
    <div style={{ paddingTop: 100, minHeight: '100vh' }}>
      {/* Header */}
      <section style={{
        padding: '80px 0 60px',
        background: 'var(--dark)',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
        textAlign: 'center',
      }}>
        <div className="container">
          <div className="overline" style={{ marginBottom: 12 }}>Accommodations</div>
          <h1 className="section-heading" style={{ marginBottom: 16 }}>Rooms & Suites</h1>
          <div className="divider" />
          <p style={{ color: 'var(--gray)', maxWidth: 480, margin: '20px auto 0', fontSize: 14 }}>
            Discover our collection of meticulously appointed rooms and suites, each designed for ultimate comfort and indulgence.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section style={{ padding: '32px 0', background: 'var(--dark-2)', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', gap: 24, flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--gold)' }}>
            <SlidersHorizontal size={16} />
            <span style={{ fontSize: 12, letterSpacing: 2, textTransform: 'uppercase' }}>Filter</span>
          </div>

          <div style={{ display: 'flex', gap: 8 }}>
            {FILTERS.map(f => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                style={{
                  padding: '8px 20px', borderRadius: 20, fontSize: 12,
                  fontWeight: 500, letterSpacing: 1, cursor: 'pointer',
                  border: activeFilter === f ? '1px solid var(--gold)' : '1px solid rgba(255,255,255,0.1)',
                  background: activeFilter === f ? 'var(--gold)' : 'transparent',
                  color: activeFilter === f ? 'var(--black)' : 'var(--gray)',
                  transition: 'var(--transition)',
                }}
              >
                {f}
              </button>
            ))}
          </div>

          <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontSize: 12, color: 'var(--gray)' }}>Max: ${maxPrice}/night</span>
            <input
              type="range" min={100} max={2000} step={50}
              value={maxPrice}
              onChange={e => setMaxPrice(Number(e.target.value))}
              style={{ accentColor: 'var(--gold)', width: 120 }}
            />
            <select value={sortBy} onChange={e => setSortBy(e.target.value)}
              style={{
                background: 'var(--dark-3)', border: '1px solid rgba(255,255,255,0.1)',
                color: 'var(--white)', padding: '7px 14px', borderRadius: 6,
                fontSize: 12, cursor: 'pointer',
              }}
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>
      </section>

      {/* Room Grid */}
      <section className="section">
        <div className="container">
          {filtered.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '80px 0', color: 'var(--gray)' }}>
              <p>No rooms match your filters. Try adjusting your criteria.</p>
            </div>
          ) : (
            <>
              <p style={{ color: 'var(--gray)', fontSize: 13, marginBottom: 32 }}>
                Showing {filtered.length} of {ROOMS.length} accommodations
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 28 }}>
                {filtered.map(room => (
                  <RoomCard key={room.id} room={room} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  )
}
