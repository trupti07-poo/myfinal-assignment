import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Tag, Clock, ChevronRight } from 'lucide-react'

const OFFERS = [
  {
    id: 1, tag: 'Limited Time', title: 'Honeymoon Escape',
    desc: 'A romantic package for two: champagne on arrival, couples spa treatment, candlelit dinner, and late checkout.',
    discount: '30% OFF', originalPrice: 860, salePrice: 602,
    valid: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
    image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=700&q=80',
    includes: ['Champagne Welcome', 'Couples Spa 90min', 'Candlelit Dinner', 'Late Checkout 2PM', 'Rose Petal Turndown'],
    highlight: true,
  },
  {
    id: 2, tag: 'Early Bird', title: 'Advance Purchase',
    desc: 'Book 30 days in advance and enjoy significant savings on any room category.',
    discount: '25% OFF', originalPrice: 320, salePrice: 240,
    valid: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000),
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=700&q=80',
    includes: ['Any Room Category', 'Free Breakfast', 'Flexible Dates', 'Priority Check-in'],
    highlight: false,
  },
  {
    id: 3, tag: 'Weekend Special', title: 'Urban Retreat',
    desc: 'Escape the city buzz with a luxurious weekend package including spa access and rooftop dining.',
    discount: '20% OFF', originalPrice: 450, salePrice: 360,
    valid: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=700&q=80',
    includes: ['2 Night Stay', 'Spa Day Pass', 'Rooftop Dinner', 'Welcome Drinks'],
    highlight: false,
  },
  {
    id: 4, tag: 'Members Only', title: 'Loyalty Package',
    desc: 'Exclusive benefits for returning guests. The more you stay, the more you save.',
    discount: '15% OFF', originalPrice: 580, salePrice: 493,
    valid: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=700&q=80',
    includes: ['Suite Upgrade', 'Free Minibar', 'Club Lounge Access', 'Bonus Points x2'],
    highlight: false,
  },
]

function Countdown({ target }) {
  const [time, setTime] = useState({ d: 0, h: 0, m: 0, s: 0 })
  useEffect(() => {
    const update = () => {
      const diff = target - Date.now()
      if (diff <= 0) return
      setTime({
        d: Math.floor(diff / 86400000),
        h: Math.floor((diff % 86400000) / 3600000),
        m: Math.floor((diff % 3600000) / 60000),
        s: Math.floor((diff % 60000) / 1000),
      })
    }
    update()
    const id = setInterval(update, 1000)
    return () => clearInterval(id)
  }, [target])

  return (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
      <Clock size={13} color="var(--gold)" />
      <span style={{ fontSize: 12, color: 'var(--gray)' }}>Expires in:</span>
      {[
        { v: time.d, l: 'D' }, { v: time.h, l: 'H' },
        { v: time.m, l: 'M' }, { v: time.s, l: 'S' },
      ].map(({ v, l }) => (
        <span key={l} style={{
          background: 'rgba(201,168,76,0.1)', border: '1px solid rgba(201,168,76,0.3)',
          borderRadius: 4, padding: '2px 8px', fontSize: 13, fontWeight: 600, color: 'var(--gold)',
        }}>
          {String(v).padStart(2, '0')}<span style={{ fontSize: 10, fontWeight: 400, marginLeft: 2 }}>{l}</span>
        </span>
      ))}
    </div>
  )
}

export default function Offers() {
  return (
    <div style={{ paddingTop: 100, minHeight: '100vh' }}>
      <section style={{ padding: '80px 0 60px', background: 'var(--dark)', textAlign: 'center' }}>
        <div className="container">
          <div className="overline" style={{ marginBottom: 12 }}>Exclusive Deals</div>
          <h1 className="section-heading" style={{ marginBottom: 16 }}>Special Offers</h1>
          <div className="divider" />
          <p style={{ color: 'var(--gray)', maxWidth: 480, margin: '20px auto 0', fontSize: 14 }}>
            Limited-time packages crafted for the discerning traveler. Book now to secure your preferred dates.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
            {OFFERS.map(offer => (
              <div key={offer.id} style={{
                display: 'grid', gridTemplateColumns: '360px 1fr', borderRadius: 12, overflow: 'hidden',
                border: offer.highlight ? '1px solid rgba(201,168,76,0.4)' : '1px solid rgba(255,255,255,0.06)',
                background: offer.highlight ? 'rgba(201,168,76,0.04)' : 'var(--dark-2)',
                transition: 'box-shadow 0.3s',
              }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = '0 16px 48px rgba(0,0,0,0.4)'}
              onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}
              >
                <div style={{ position: 'relative', overflow: 'hidden' }}>
                  <img src={offer.image} alt={offer.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', minHeight: 260, transition: 'transform 0.5s' }}
                    onMouseEnter={e => e.target.style.transform = 'scale(1.05)'}
                    onMouseLeave={e => e.target.style.transform = 'scale(1)'}
                  />
                  <div style={{
                    position: 'absolute', top: 16, left: 16,
                    background: offer.highlight ? 'var(--gold)' : 'rgba(10,10,10,0.8)',
                    color: offer.highlight ? 'var(--black)' : 'var(--white)',
                    backdropFilter: 'blur(8px)',
                    padding: '6px 14px', borderRadius: 4,
                    fontSize: 11, fontWeight: 600, letterSpacing: 2, textTransform: 'uppercase',
                  }}>
                    <Tag size={10} style={{ display: 'inline', marginRight: 4 }} />
                    {offer.tag}
                  </div>
                  <div style={{
                    position: 'absolute', top: 16, right: 16,
                    background: '#ef4444', color: 'white',
                    padding: '6px 12px', borderRadius: 4,
                    fontSize: 13, fontWeight: 700,
                  }}>
                    {offer.discount}
                  </div>
                </div>

                <div style={{ padding: 36 }}>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 400, marginBottom: 12 }}>
                    {offer.title}
                  </h3>
                  <p style={{ color: 'var(--gray)', fontSize: 14, lineHeight: 1.8, marginBottom: 20 }}>{offer.desc}</p>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 24 }}>
                    {offer.includes.map(inc => (
                      <span key={inc} style={{
                        fontSize: 11, padding: '5px 12px',
                        background: 'rgba(201,168,76,0.08)', border: '1px solid rgba(201,168,76,0.2)',
                        borderRadius: 20, color: 'var(--gold-light)',
                      }}>
                        ✓ {inc}
                      </span>
                    ))}
                  </div>

                  <Countdown target={offer.valid} />

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 24 }}>
                    <div>
                      <span style={{ fontSize: 13, color: 'var(--gray)', textDecoration: 'line-through', marginRight: 8 }}>
                        ${offer.originalPrice}
                      </span>
                      <span style={{ fontFamily: 'var(--font-display)', fontSize: 32, color: 'var(--gold)' }}>
                        ${offer.salePrice}
                      </span>
                      <span style={{ fontSize: 12, color: 'var(--gray)', marginLeft: 4 }}>/night</span>
                    </div>
                    <Link to="/rooms" className="btn-primary" style={{ fontSize: 12 }}>
                      Book Offer <ChevronRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <style>{`@media(max-width:768px){div[style*="grid-template-columns: 360px"]{grid-template-columns:1fr !important;}}`}</style>
    </div>
  )
}
