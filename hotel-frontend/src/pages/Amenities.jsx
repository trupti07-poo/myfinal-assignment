import { Waves, Dumbbell, Utensils, Wifi, Car, Wine, Sparkles, Clock } from 'lucide-react'

const AMENITIES = [
  { icon: Waves, title: 'Infinity Pool', desc: 'Heated rooftop infinity pool with panoramic city views, open year-round. Adjacent sundeck with premium loungers.', image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&q=80' },
  { icon: Sparkles, title: 'Aurum Spa', desc: 'Award-winning spa offering 25+ treatments. Hot stone massages, facials, aromatherapy, and private treatment suites.', image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&q=80' },
  { icon: Utensils, title: 'Fine Dining', desc: '3 signature restaurants helmed by Michelin-starred chefs. Farm-to-table breakfast, contemporary cuisine, and rooftop bar.', image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80' },
  { icon: Dumbbell, title: 'Fitness Center', desc: 'State-of-the-art 24/7 fitness center with personal trainers available. Yoga, pilates, and meditation classes daily.', image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&q=80' },
  { icon: Car, title: 'Valet & Transfer', desc: 'Complimentary valet parking for guests. Private limousine transfers, helicopter pad access, and airport concierge.', image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=600&q=80' },
  { icon: Wine, title: 'Whisky Bar', desc: 'Curated selection of over 300 rare whiskies and spirits from around the world. Live jazz Tuesday through Sunday.', image: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=600&q=80' },
]

const QUICK = [
  { icon: Wifi, label: 'Complimentary WiFi' },
  { icon: Clock, label: '24/7 Room Service' },
  { icon: Sparkles, label: 'Daily Housekeeping' },
  { icon: Car, label: 'Concierge Service' },
]

export default function Amenities() {
  return (
    <div style={{ paddingTop: 100, minHeight: '100vh' }}>
      <section style={{ padding: '80px 0 60px', background: 'var(--dark)', textAlign: 'center' }}>
        <div className="container">
          <div className="overline" style={{ marginBottom: 12 }}>World-Class Facilities</div>
          <h1 className="section-heading" style={{ marginBottom: 16 }}>Hotel Amenities</h1>
          <div className="divider" />
          <p style={{ color: 'var(--gray)', maxWidth: 520, margin: '20px auto 0', fontSize: 14, lineHeight: 1.8 }}>
            Every amenity at Aurum Grand is designed to elevate your stay from comfortable to extraordinary.
          </p>
        </div>
      </section>

      {/* Quick amenities */}
      <section style={{ padding: '32px 0', background: 'var(--dark-2)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'center', gap: 48, flexWrap: 'wrap' }}>
            {QUICK.map(({ icon: Icon, label }) => (
              <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Icon size={16} color="var(--gold)" />
                <span style={{ fontSize: 13, color: 'var(--gray-light)' }}>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main amenities grid */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: 32 }}>
            {AMENITIES.map(({ icon: Icon, title, desc, image }) => (
              <div key={title} style={{
                background: 'var(--dark-2)',
                border: '1px solid rgba(255,255,255,0.06)',
                borderRadius: 12, overflow: 'hidden',
                transition: 'transform 0.3s, box-shadow 0.3s',
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 16px 48px rgba(0,0,0,0.4)' }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none' }}
              >
                <div style={{ height: 220, overflow: 'hidden' }}>
                  <img src={image} alt={title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s' }}
                    onMouseEnter={e => e.target.style.transform = 'scale(1.05)'}
                    onMouseLeave={e => e.target.style.transform = 'scale(1)'}
                  />
                </div>
                <div style={{ padding: 28 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                    <div style={{
                      width: 40, height: 40, borderRadius: '50%',
                      background: 'rgba(201,168,76,0.1)', border: '1px solid rgba(201,168,76,0.3)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <Icon size={18} color="var(--gold)" />
                    </div>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 400 }}>{title}</h3>
                  </div>
                  <p style={{ color: 'var(--gray)', fontSize: 13, lineHeight: 1.8 }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
