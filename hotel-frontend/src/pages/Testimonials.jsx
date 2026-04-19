import { useState } from 'react'
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react'

const TESTIMONIALS = [
  { id: 1, name: 'Alexandra Chen', role: 'CEO, TechVentures', location: 'San Francisco, CA', rating: 5, text: 'Aurum Grand redefined what luxury travel means to me. Every detail was immaculate — from the personalized welcome to the extraordinary spa experience. I have stayed in many five-star properties worldwide, but this was something truly special.', avatar: 'AC', stay: 'Penthouse Suite, 5 nights' },
  { id: 2, name: 'James & Emily Thornton', role: 'Anniversary Guests', location: 'London, UK', rating: 5, text: 'We celebrated our 10th anniversary here and the team made it unforgettable. The champagne surprise in our room, the candlelit dinner — everything was perfectly orchestrated. We will be back for our 20th, without question.', avatar: 'JE', stay: 'Executive Suite, 3 nights' },
  { id: 3, name: 'Marcus Williams', role: 'Travel Journalist', location: 'New York, NY', rating: 5, text: 'As someone who reviews hotels professionally, I approach every stay with a critical eye. Aurum Grand surpassed expectations at every turn. The attention to detail, the warmth of the staff, and the culinary excellence place it among the world\'s finest.', avatar: 'MW', stay: 'Deluxe King Room, 4 nights' },
  { id: 4, name: 'Priya Sharma', role: 'Architect', location: 'Mumbai, India', rating: 5, text: 'The design of this hotel is a masterclass in luxury hospitality. Every space flows beautifully into the next. But what truly elevates it is the service — intuitive, warm, and never intrusive. I felt truly at home.', avatar: 'PS', stay: 'Garden Villa, 7 nights' },
  { id: 5, name: 'Robert & Claire Dubois', role: 'Leisure Travelers', location: 'Paris, France', rating: 5, text: 'Quelle expérience extraordinaire! From the moment our car arrived, everything was seamless. The rooftop pool at sunset is something we will never forget. This is our new favorite address in the city.', avatar: 'RD', stay: 'Junior Suite, 4 nights' },
]

const LOGOS = ['Forbes Travel Guide', 'Condé Nast Traveller', 'Luxury Travel Magazine', 'Travel + Leisure', 'The New York Times']

export default function Testimonials() {
  const [current, setCurrent] = useState(0)
  const prev = () => setCurrent(c => (c - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
  const next = () => setCurrent(c => (c + 1) % TESTIMONIALS.length)
  const t = TESTIMONIALS[current]

  return (
    <div style={{ paddingTop: 100, minHeight: '100vh' }}>
      <section style={{ padding: '80px 0 60px', background: 'var(--dark)', textAlign: 'center' }}>
        <div className="container">
          <div className="overline" style={{ marginBottom: 12 }}>Guest Stories</div>
          <h1 className="section-heading" style={{ marginBottom: 16 }}>What Our Guests Say</h1>
          <div className="divider" />
        </div>
      </section>

      {/* Featured testimonial carousel */}
      <section style={{ padding: '80px 0', background: 'var(--dark-2)' }}>
        <div className="container" style={{ maxWidth: 860 }}>
          <div style={{ textAlign: 'center', position: 'relative', padding: '0 60px' }}>
            <Quote size={48} color="rgba(201,168,76,0.2)" style={{ margin: '0 auto 24px' }} />

            <p style={{
              fontFamily: 'var(--font-display)', fontSize: 'clamp(1.1rem, 2.5vw, 1.5rem)',
              fontWeight: 300, fontStyle: 'italic', lineHeight: 1.7,
              color: 'var(--white)', marginBottom: 40, minHeight: 120,
              transition: 'opacity 0.3s',
            }}>
              "{t.text}"
            </p>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, marginBottom: 16 }}>
              <div style={{
                width: 56, height: 56, borderRadius: '50%',
                background: 'rgba(201,168,76,0.15)', border: '2px solid var(--gold)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'var(--font-display)', fontSize: 20, color: 'var(--gold)',
              }}>
                {t.avatar}
              </div>
              <div style={{ textAlign: 'left' }}>
                <div style={{ fontWeight: 500, marginBottom: 2 }}>{t.name}</div>
                <div style={{ fontSize: 12, color: 'var(--gray)' }}>{t.role} · {t.location}</div>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', gap: 4, marginBottom: 8 }}>
              {[...Array(t.rating)].map((_, i) => <Star key={i} size={14} fill="var(--gold)" color="var(--gold)" />)}
            </div>
            <div style={{ fontSize: 12, color: 'var(--gray)' }}>{t.stay}</div>

            {/* Nav */}
            <button onClick={prev} style={{
              position: 'absolute', left: 0, top: '50%', transform: 'translateY(-50%)',
              background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '50%', width: 44, height: 44,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'var(--white)', cursor: 'pointer', transition: 'var(--transition)',
            }}
            onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--gold)'}
            onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'}
            >
              <ChevronLeft size={18} />
            </button>
            <button onClick={next} style={{
              position: 'absolute', right: 0, top: '50%', transform: 'translateY(-50%)',
              background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '50%', width: 44, height: 44,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'var(--white)', cursor: 'pointer', transition: 'var(--transition)',
            }}
            onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--gold)'}
            onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'}
            >
              <ChevronRight size={18} />
            </button>

            {/* Dots */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 24 }}>
              {TESTIMONIALS.map((_, i) => (
                <button key={i} onClick={() => setCurrent(i)} style={{
                  width: i === current ? 24 : 8, height: 8, borderRadius: 4,
                  background: i === current ? 'var(--gold)' : 'rgba(255,255,255,0.2)',
                  border: 'none', cursor: 'pointer', transition: 'all 0.3s',
                }} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* All reviews grid */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 24 }}>
            {TESTIMONIALS.map(t => (
              <div key={t.id} className="glass-card" style={{ padding: 28, transition: 'var(--transition)' }}
              onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(201,168,76,0.35)'}
              onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--glass-border)'}
              >
                <div style={{ display: 'flex', gap: 4, marginBottom: 16 }}>
                  {[...Array(t.rating)].map((_, i) => <Star key={i} size={13} fill="var(--gold)" color="var(--gold)" />)}
                </div>
                <p style={{ color: 'var(--gray-light)', fontSize: 13, lineHeight: 1.8, marginBottom: 20, fontStyle: 'italic' }}>
                  "{t.text.slice(0, 180)}..."
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: '50%',
                    background: 'rgba(201,168,76,0.1)', border: '1px solid rgba(201,168,76,0.3)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: 'var(--font-display)', fontSize: 16, color: 'var(--gold)',
                  }}>
                    {t.avatar}
                  </div>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 500 }}>{t.name}</div>
                    <div style={{ fontSize: 11, color: 'var(--gray)' }}>{t.stay}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Press logos */}
      <section style={{ padding: '40px 0', background: 'var(--dark-2)', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="container">
          <p style={{ textAlign: 'center', fontSize: 11, color: 'var(--gray)', letterSpacing: 3, textTransform: 'uppercase', marginBottom: 24 }}>
            As featured in
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 40, flexWrap: 'wrap' }}>
            {LOGOS.map(logo => (
              <div key={logo} style={{ fontSize: 13, fontWeight: 500, letterSpacing: 1, color: 'rgba(255,255,255,0.25)', textTransform: 'uppercase' }}>
                {logo}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
