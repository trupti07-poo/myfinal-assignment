import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useBooking } from '../context/BookingContext'
import { createCheckoutSession } from '../api/bookingApi'
import { loadStripe } from '@stripe/stripe-js'
import { CreditCard, Lock, ChevronRight, Shield } from 'lucide-react'
import toast from 'react-hot-toast'

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY || 'pk_test_placeholder')

export default function Payment() {
  const navigate = useNavigate()
  const { bookingData } = useBooking()
  const [loading, setLoading] = useState(false)

  const { room, checkIn, checkOut, nights, totalPrice, guests, bookingId } = bookingData

  if (!room) {
    navigate('/rooms')
    return null
  }

  const handleStripeCheckout = async () => {
    setLoading(true)
    try {
      const { sessionId } = await createCheckoutSession(bookingId, totalPrice)
      const stripe = await stripePromise
      const { error } = await stripe.redirectToCheckout({ sessionId })
      if (error) throw error
    } catch (err) {
      toast.error(err.response?.data?.message || 'Payment initialization failed')
      setLoading(false)
    }
  }

  const handleDemoPayment = () => {
    toast.success('Demo payment successful!')
    setTimeout(() => navigate('/confirmation'), 800)
  }

  return (
    <div style={{ paddingTop: 100, minHeight: '100vh' }}>
      <section style={{ padding: '60px 0 40px', background: 'var(--dark)', borderBottom: '1px solid rgba(255,255,255,0.05)', textAlign: 'center' }}>
        <div className="container">
          <div className="overline" style={{ marginBottom: 12 }}>Step 2 of 3</div>
          <h1 className="section-heading">Secure Payment</h1>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0, marginTop: 32 }}>
            {['Select Details', 'Payment', 'Confirmation'].map((s, i) => (
              <div key={s} style={{ display: 'flex', alignItems: 'center' }}>
                <div style={{
                  width: 32, height: 32, borderRadius: '50%',
                  background: i <= 1 ? 'var(--gold)' : 'rgba(255,255,255,0.1)',
                  color: i <= 1 ? 'var(--black)' : 'var(--gray)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 13, fontWeight: 600,
                }}>
                  {i === 0 ? '✓' : i + 1}
                </div>
                <span style={{ fontSize: 12, margin: '0 8px', color: i === 1 ? 'var(--white)' : 'var(--gray)' }}>{s}</span>
                {i < 2 && <div style={{ width: 40, height: 1, background: i === 0 ? 'var(--gold)' : 'rgba(255,255,255,0.1)', marginRight: 8 }} />}
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="container" style={{ padding: '60px 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 40, alignItems: 'start' }}>
          {/* Payment options */}
          <div>
            <div className="glass-card" style={{ padding: 32, marginBottom: 24 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
                <CreditCard size={20} color="var(--gold)" />
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 22 }}>Payment Method</h3>
              </div>

              {/* Stripe Button */}
              <button
                className="btn-primary"
                onClick={handleStripeCheckout}
                disabled={loading}
                style={{ width: '100%', justifyContent: 'center', marginBottom: 16, fontSize: 14 }}
              >
                {loading ? 'Redirecting to Stripe...' : (
                  <><Lock size={16} /> Pay ${totalPrice} with Stripe</>
                )}
              </button>

              <div style={{ textAlign: 'center', color: 'var(--gray)', fontSize: 12, marginBottom: 16 }}>— or —</div>

              {/* Demo Button */}
              <button
                className="btn-outline"
                onClick={handleDemoPayment}
                style={{ width: '100%', justifyContent: 'center', fontSize: 13 }}
              >
                <ChevronRight size={16} /> Demo: Skip to Confirmation
              </button>

              <p style={{ fontSize: 11, color: 'var(--gray)', marginTop: 16, textAlign: 'center' }}>
                Use demo button for testing. Real Stripe requires API keys in .env.
              </p>
            </div>

            {/* Security notice */}
            <div style={{
              display: 'flex', gap: 16, padding: 20,
              background: 'rgba(201,168,76,0.05)', border: '1px solid rgba(201,168,76,0.15)',
              borderRadius: 8,
            }}>
              <Shield size={20} color="var(--gold)" style={{ flexShrink: 0 }} />
              <div>
                <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 4 }}>Secure & Encrypted</div>
                <div style={{ fontSize: 12, color: 'var(--gray)' }}>
                  All transactions are secured with 256-bit SSL encryption. Your payment details are never stored on our servers.
                </div>
              </div>
            </div>

            {/* Accepted cards */}
            <div style={{ marginTop: 20, display: 'flex', gap: 12, alignItems: 'center' }}>
              <span style={{ fontSize: 12, color: 'var(--gray)' }}>Accepted:</span>
              {['VISA', 'MC', 'AMEX', 'DISCOVER'].map(c => (
                <span key={c} style={{
                  padding: '4px 10px', borderRadius: 4,
                  background: 'var(--dark-2)', border: '1px solid rgba(255,255,255,0.1)',
                  fontSize: 11, fontWeight: 600, letterSpacing: 1,
                }}>
                  {c}
                </span>
              ))}
            </div>
          </div>

          {/* Booking Summary */}
          <div style={{ position: 'sticky', top: 100 }}>
            <div className="glass-card" style={{ padding: 28 }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 22, marginBottom: 20 }}>Order Summary</h3>
              <img src={room.image} alt={room.name}
                style={{ width: '100%', height: 150, objectFit: 'cover', borderRadius: 8, marginBottom: 20 }} />
              <div style={{ marginBottom: 16 }}>
                <div style={{ fontSize: 16, fontWeight: 500, marginBottom: 6 }}>{room.name}</div>
                <div style={{ fontSize: 12, color: 'var(--gray)', marginBottom: 4 }}>
                  {new Date(checkIn).toLocaleDateString()} → {new Date(checkOut).toLocaleDateString()}
                </div>
                <div style={{ fontSize: 12, color: 'var(--gray)' }}>{nights} nights · {guests} guests</div>
              </div>
              <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--gray)', fontSize: 13 }}>Total Amount</span>
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: 26, color: 'var(--gold)' }}>${totalPrice}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <style>{`@media(max-width:900px){ .container > div { grid-template-columns: 1fr !important; } div[style*="position: sticky"] { position: relative !important; top: 0 !important; }}`}</style>
    </div>
  )
}
