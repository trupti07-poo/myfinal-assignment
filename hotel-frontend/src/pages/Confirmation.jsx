import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useBooking } from '../context/BookingContext'
import { CheckCircle, Calendar, Users, Home, LayoutDashboard } from 'lucide-react'

export default function Confirmation() {
  const { bookingData, clearBooking } = useBooking()
  const navigate = useNavigate()
  const { room, checkIn, checkOut, nights, totalPrice, guests } = bookingData

  useEffect(() => {
    if (!room) navigate('/')
  }, [room, navigate])

  if (!room) return null

  const confNumber = 'AUR-' + Math.random().toString(36).toUpperCase().slice(2, 9)

  return (
    <div style={{ paddingTop: 120, minHeight: '100vh', paddingBottom: 80 }}>
      <div className="container" style={{ maxWidth: 720 }}>
        {/* Success Header */}
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <div style={{
            width: 80, height: 80, borderRadius: '50%',
            background: 'rgba(201,168,76,0.1)', border: '2px solid var(--gold)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 24px',
            animation: 'fadeIn 0.5s ease',
          }}>
            <CheckCircle size={40} color="var(--gold)" />
          </div>
          <div className="overline" style={{ marginBottom: 12 }}>Booking Confirmed</div>
          <h1 className="section-heading" style={{ marginBottom: 12 }}>
            Your stay is <em style={{ color: 'var(--gold)' }}>confirmed!</em>
          </h1>
          <p style={{ color: 'var(--gray)', fontSize: 14 }}>
            A confirmation has been sent to your email. Confirmation #{confNumber}
          </p>
        </div>

        {/* Booking Card */}
        <div className="glass-card" style={{ padding: 32, marginBottom: 24 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }}>
            <div>
              <img src={room.image} alt={room.name}
                style={{ width: '100%', height: 180, objectFit: 'cover', borderRadius: 8, marginBottom: 16 }} />
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 22, marginBottom: 8 }}>{room.name}</h3>
              <p style={{ color: 'var(--gray)', fontSize: 13 }}>Aurum Grand & Suites, Manhattan</p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {[
                { icon: Calendar, label: 'Check-in', value: new Date(checkIn).toLocaleDateString('en-US', { weekday: 'short', month: 'long', day: 'numeric' }) },
                { icon: Calendar, label: 'Check-out', value: new Date(checkOut).toLocaleDateString('en-US', { weekday: 'short', month: 'long', day: 'numeric' }) },
                { icon: Home, label: 'Duration', value: `${nights} Night${nights > 1 ? 's' : ''}` },
                { icon: Users, label: 'Guests', value: `${guests} Guest${guests > 1 ? 's' : ''}` },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label}>
                  <div style={{ fontSize: 11, color: 'var(--gray)', letterSpacing: 2, textTransform: 'uppercase', marginBottom: 4 }}>{label}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Icon size={14} color="var(--gold)" />
                    <span style={{ fontSize: 14 }}>{value}</span>
                  </div>
                </div>
              ))}
              <div style={{ borderTop: '1px solid rgba(201,168,76,0.2)', paddingTop: 16 }}>
                <div style={{ fontSize: 11, color: 'var(--gray)', letterSpacing: 2, textTransform: 'uppercase', marginBottom: 4 }}>Total Paid</div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 32, color: 'var(--gold)' }}>${totalPrice}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Important info */}
        <div style={{ padding: 24, background: 'rgba(201,168,76,0.05)', border: '1px solid rgba(201,168,76,0.15)', borderRadius: 8, marginBottom: 32 }}>
          <h4 style={{ fontSize: 13, fontWeight: 600, letterSpacing: 1, marginBottom: 12, color: 'var(--gold)' }}>IMPORTANT INFORMATION</h4>
          {[
            'Check-in time: 3:00 PM. Early check-in subject to availability.',
            'Check-out time: 12:00 PM. Late check-out available upon request.',
            'Valid photo ID required at check-in.',
            'Our concierge team will contact you 24 hours before arrival.',
          ].map((info, i) => (
            <p key={i} style={{ fontSize: 13, color: 'var(--gray)', marginBottom: 8, paddingLeft: 16, position: 'relative' }}>
              <span style={{ position: 'absolute', left: 0, color: 'var(--gold)' }}>•</span>
              {info}
            </p>
          ))}
        </div>

        {/* CTAs */}
        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/dashboard" className="btn-primary" onClick={clearBooking}>
            <LayoutDashboard size={16} /> View Dashboard
          </Link>
          <Link to="/" className="btn-outline" onClick={clearBooking}>
            Back to Home
          </Link>
        </div>
      </div>
      <style>{`@media(max-width:640px){.glass-card > div {grid-template-columns:1fr !important;}}`}</style>
    </div>
  )
}
