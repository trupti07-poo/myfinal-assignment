import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useBooking } from '../context/BookingContext'
import { useAuth } from '../auth/AuthContext'
import { calculateNights, calculateTotal, ROOMS } from '../utils/calculatePrice'
import { createBooking } from '../api/bookingApi'
import DatePicker from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'
import { Calendar, Users, Info, ChevronRight } from 'lucide-react'
import toast from 'react-hot-toast'

export default function Booking() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const { bookingData, updateBooking } = useBooking()
  const [selectedRoom, setSelectedRoom] = useState(bookingData.room || ROOMS[0])
  const [checkIn, setCheckIn] = useState(bookingData.checkIn ? new Date(bookingData.checkIn) : null)
  const [checkOut, setCheckOut] = useState(bookingData.checkOut ? new Date(bookingData.checkOut) : null)
  const [guests, setGuests] = useState(bookingData.guests || 2)
  const [loading, setLoading] = useState(false)
  const [requests, setRequests] = useState('')

  const nights = calculateNights(checkIn, checkOut)
  const pricing = nights > 0 ? calculateTotal(selectedRoom.price, nights, guests) : null

  const handleContinue = async () => {
    if (!checkIn || !checkOut) { toast.error('Please select dates'); return }
    if (nights <= 0) { toast.error('Check-out must be after check-in'); return }
    if (!user) {
      updateBooking({ room: selectedRoom, checkIn, checkOut, guests, nights, totalPrice: pricing.total })
      navigate('/login')
      return
    }
    setLoading(true)
    try {
      const booking = await createBooking({
        roomId: selectedRoom.id,
        roomName: selectedRoom.name,
        checkIn, checkOut, guests,
        nights, pricePerNight: selectedRoom.price,
        totalPrice: pricing.total,
        specialRequests: requests,
      })
      updateBooking({ room: selectedRoom, checkIn, checkOut, guests, nights, totalPrice: pricing.total, bookingId: booking._id })
      navigate('/payment')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create booking')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ paddingTop: 100, minHeight: '100vh' }}>
      <section style={{ padding: '60px 0 40px', background: 'var(--dark)', borderBottom: '1px solid rgba(255,255,255,0.05)', textAlign: 'center' }}>
        <div className="container">
          <div className="overline" style={{ marginBottom: 12 }}>Step 1 of 3</div>
          <h1 className="section-heading">Complete Your Booking</h1>
          {/* Progress */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0, marginTop: 32 }}>
            {['Select Details', 'Payment', 'Confirmation'].map((s, i) => (
              <div key={s} style={{ display: 'flex', alignItems: 'center' }}>
                <div style={{
                  width: 32, height: 32, borderRadius: '50%',
                  background: i === 0 ? 'var(--gold)' : 'rgba(255,255,255,0.1)',
                  color: i === 0 ? 'var(--black)' : 'var(--gray)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 13, fontWeight: 600,
                }}>
                  {i + 1}
                </div>
                <span style={{ fontSize: 12, margin: '0 8px', color: i === 0 ? 'var(--white)' : 'var(--gray)' }}>{s}</span>
                {i < 2 && <div style={{ width: 40, height: 1, background: 'rgba(255,255,255,0.1)', marginRight: 8 }} />}
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="container" style={{ padding: '60px 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 40, alignItems: 'start' }}>
          {/* Left: Form */}
          <div>
            {/* Room Selection */}
            <div style={{ marginBottom: 36 }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 22, marginBottom: 20 }}>Select Room</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {ROOMS.map(room => (
                  <div key={room.id}
                    onClick={() => setSelectedRoom(room)}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 16,
                      padding: '16px 20px', borderRadius: 8, cursor: 'pointer',
                      border: selectedRoom.id === room.id ? '1px solid var(--gold)' : '1px solid rgba(255,255,255,0.08)',
                      background: selectedRoom.id === room.id ? 'rgba(201,168,76,0.06)' : 'var(--dark-2)',
                      transition: 'var(--transition)',
                    }}
                  >
                    <img src={room.image} alt={room.name} style={{ width: 70, height: 50, objectFit: 'cover', borderRadius: 4 }} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 15, fontWeight: 500, marginBottom: 2 }}>{room.name}</div>
                      <div style={{ fontSize: 12, color: 'var(--gray)' }}>{room.size}m² · {room.bed} · {room.capacity} guests</div>
                    </div>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, color: 'var(--gold)' }}>
                      ${room.price}<span style={{ fontSize: 12, fontFamily: 'var(--font-body)', color: 'var(--gray)' }}>/night</span>
                    </div>
                    <div style={{
                      width: 20, height: 20, borderRadius: '50%',
                      border: '2px solid ' + (selectedRoom.id === room.id ? 'var(--gold)' : 'var(--gray)'),
                      background: selectedRoom.id === room.id ? 'var(--gold)' : 'transparent',
                      flexShrink: 0,
                    }} />
                  </div>
                ))}
              </div>
            </div>

            {/* Date & Guest */}
            <div style={{ marginBottom: 36 }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 22, marginBottom: 20 }}>Your Stay</h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
                <div className="form-group">
                  <label className="form-label"><Calendar size={11} style={{ display: 'inline' }} /> Check In</label>
                  <DatePicker selected={checkIn} onChange={setCheckIn} minDate={new Date()} placeholderText="Date" className="form-input" />
                </div>
                <div className="form-group">
                  <label className="form-label"><Calendar size={11} style={{ display: 'inline' }} /> Check Out</label>
                  <DatePicker selected={checkOut} onChange={setCheckOut} minDate={checkIn || new Date()} placeholderText="Date" className="form-input" />
                </div>
                <div className="form-group">
                  <label className="form-label"><Users size={11} style={{ display: 'inline' }} /> Guests</label>
                  <select value={guests} onChange={e => setGuests(Number(e.target.value))} className="form-input">
                    {[1,2,3,4,5,6].map(n => <option key={n} value={n}>{n} Guest{n>1?'s':''}</option>)}
                  </select>
                </div>
              </div>
            </div>

            {/* Special Requests */}
            <div className="form-group">
              <label className="form-label">Special Requests (Optional)</label>
              <textarea
                value={requests}
                onChange={e => setRequests(e.target.value)}
                className="form-input"
                placeholder="Late check-in, dietary requirements, room preferences..."
                rows={3}
                style={{ resize: 'vertical' }}
              />
            </div>
          </div>

          {/* Right: Summary */}
          <div style={{ position: 'sticky', top: 100 }}>
            <div className="glass-card" style={{ padding: 28 }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 22, marginBottom: 20 }}>Booking Summary</h3>

              <img src={selectedRoom.image} alt={selectedRoom.name}
                style={{ width: '100%', height: 160, objectFit: 'cover', borderRadius: 8, marginBottom: 20 }} />

              <div style={{ marginBottom: 20 }}>
                <div style={{ fontSize: 18, fontWeight: 500, marginBottom: 4 }}>{selectedRoom.name}</div>
                {checkIn && checkOut && (
                  <div style={{ fontSize: 13, color: 'var(--gray)', display: 'flex', gap: 4 }}>
                    <span>{checkIn.toLocaleDateString()}</span> → <span>{checkOut.toLocaleDateString()}</span>
                  </div>
                )}
              </div>

              {pricing ? (
                <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: 20 }}>
                  {[
                    { label: `$${selectedRoom.price} × ${nights} nights`, value: `$${pricing.base}` },
                    { label: `${guests} guests`, value: pricing.guestFee > 0 ? `$${pricing.guestFee}` : 'Included' },
                    { label: 'Taxes & fees (12%)', value: `$${pricing.taxes}` },
                  ].map(row => (
                    <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12, fontSize: 13 }}>
                      <span style={{ color: 'var(--gray)' }}>{row.label}</span>
                      <span>{row.value}</span>
                    </div>
                  ))}
                  <div style={{
                    display: 'flex', justifyContent: 'space-between',
                    borderTop: '1px solid rgba(201,168,76,0.3)', paddingTop: 16, marginTop: 8,
                  }}>
                    <span style={{ fontWeight: 600 }}>Total</span>
                    <span style={{ fontFamily: 'var(--font-display)', fontSize: 24, color: 'var(--gold)' }}>${pricing.total}</span>
                  </div>
                </div>
              ) : (
                <div style={{ padding: '20px 0', textAlign: 'center', color: 'var(--gray)', fontSize: 13 }}>
                  <Info size={16} style={{ marginBottom: 8, display: 'block', margin: '0 auto 8px' }} />
                  Select dates to see pricing
                </div>
              )}

              <button
                className="btn-primary"
                onClick={handleContinue}
                disabled={loading || !checkIn || !checkOut}
                style={{
                  width: '100%', justifyContent: 'center', marginTop: 20,
                  opacity: (!checkIn || !checkOut) ? 0.5 : 1,
                  fontSize: 13,
                }}
              >
                {loading ? 'Processing...' : (
                  <>{user ? 'Proceed to Payment' : 'Sign In to Continue'} <ChevronRight size={16} /></>
                )}
              </button>

              <p style={{ fontSize: 11, color: 'var(--gray)', textAlign: 'center', marginTop: 12 }}>
                Free cancellation up to 48 hours before check-in
              </p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media(max-width:900px){
          .container > div { grid-template-columns: 1fr !important; }
          div[style*="position: sticky"] { position: relative !important; top: 0 !important; }
        }
        .react-datepicker { background: var(--dark-2) !important; border-color: rgba(201,168,76,0.3) !important; }
        .react-datepicker__header { background: var(--dark-3) !important; border-color: rgba(201,168,76,0.2) !important; }
        .react-datepicker__current-month, .react-datepicker__day-name { color: var(--gold) !important; }
        .react-datepicker__day { color: var(--white) !important; }
        .react-datepicker__day:hover { background: rgba(201,168,76,0.2) !important; }
        .react-datepicker__day--selected { background: var(--gold) !important; color: var(--black) !important; }
        .react-datepicker__day--disabled { color: var(--gray) !important; opacity: 0.4; }
      `}</style>
    </div>
  )
}
