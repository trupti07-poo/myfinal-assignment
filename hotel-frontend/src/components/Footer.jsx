import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail, Instagram, Twitter, Facebook } from 'lucide-react'

export default function Footer() {
  return (
    <footer style={{
      background: 'var(--dark)',
      borderTop: '1px solid rgba(201,168,76,0.15)',
      padding: '80px 0 0',
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: 48,
          paddingBottom: 60,
        }}>
          {/* Brand */}
          <div>
            <div style={{ marginBottom: 20 }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 32, color: 'var(--gold)', letterSpacing: 3 }}>AURUM</div>
              <div style={{ fontSize: 9, letterSpacing: 5, color: 'var(--gray)', textTransform: 'uppercase' }}>Grand & Suites</div>
            </div>
            <p style={{ color: 'var(--gray)', fontSize: 13, lineHeight: 1.8, maxWidth: 280 }}>
              Where luxury meets comfort. Experience the pinnacle of hospitality in our award-winning property.
            </p>
            <div style={{ display: 'flex', gap: 16, marginTop: 24 }}>
              {[Instagram, Twitter, Facebook].map((Icon, i) => (
                <a key={i} href="#" style={{
                  width: 36, height: 36, borderRadius: '50%',
                  border: '1px solid rgba(201,168,76,0.3)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'var(--gray)', transition: 'var(--transition)',
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--gold)'; e.currentTarget.style.color = 'var(--gold)' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(201,168,76,0.3)'; e.currentTarget.style.color = 'var(--gray)' }}
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ fontSize: 11, letterSpacing: 3, fontWeight: 500, textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 24 }}>
              Explore
            </h4>
            {[
              { to: '/rooms', label: 'Rooms & Suites' },
              { to: '/amenities', label: 'Amenities' },
              { to: '/gallery', label: 'Gallery' },
              { to: '/offers', label: 'Special Offers' },
              { to: '/testimonials', label: 'Guest Reviews' },
            ].map(link => (
              <Link key={link.to} to={link.to} style={{
                display: 'block', color: 'var(--gray)', fontSize: 13,
                marginBottom: 12, transition: 'color 0.2s',
              }}
              onMouseEnter={e => e.target.style.color = 'var(--white)'}
              onMouseLeave={e => e.target.style.color = 'var(--gray)'}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Services */}
          <div>
            <h4 style={{ fontSize: 11, letterSpacing: 3, fontWeight: 500, textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 24 }}>
              Services
            </h4>
            {[
              'Fine Dining', 'Spa & Wellness', 'Business Center',
              'Concierge', 'Airport Transfer', 'Event Venues'
            ].map(s => (
              <div key={s} style={{ color: 'var(--gray)', fontSize: 13, marginBottom: 12 }}>{s}</div>
            ))}
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ fontSize: 11, letterSpacing: 3, fontWeight: 500, textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 24 }}>
              Contact
            </h4>
            {[
              { icon: MapPin, text: '5 Palace Boulevard, Manhattan, NY 10001' },
              { icon: Phone, text: '+1 (212) 555-8000' },
              { icon: Mail, text: 'reservations@aurumgrand.com' },
            ].map(({ icon: Icon, text }) => (
              <div key={text} style={{ display: 'flex', gap: 12, marginBottom: 16, alignItems: 'flex-start' }}>
                <Icon size={14} color="var(--gold)" style={{ marginTop: 2, flexShrink: 0 }} />
                <span style={{ color: 'var(--gray)', fontSize: 13 }}>{text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.06)',
          padding: '24px 0',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 12,
        }}>
          <span style={{ color: 'var(--gray)', fontSize: 12 }}>
            © {new Date().getFullYear()} Aurum Grand & Suites. All rights reserved.
          </span>
          <div style={{ display: 'flex', gap: 24 }}>
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map(t => (
              <a key={t} href="#" style={{ color: 'var(--gray)', fontSize: 12, transition: 'color 0.2s' }}
              onMouseEnter={e => e.target.style.color = 'var(--gold)'}
              onMouseLeave={e => e.target.style.color = 'var(--gray)'}
              >
                {t}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
