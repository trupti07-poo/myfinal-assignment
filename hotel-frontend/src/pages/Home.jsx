import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useBooking } from '../context/BookingContext'
import { ROOMS } from '../utils/calculatePrice'
import RoomCard from '../components/RoomCard'
import { ChevronDown, Star, Award, Shield, Clock } from 'lucide-react'
import DatePicker from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'
import toast from 'react-hot-toast'

const STATS = [
  { value: '500+', label: 'Luxury Rooms' },
  { value: '4.9★', label: 'Guest Rating' },
  { value: '25+', label: 'Years Excellence' },
  { value: '180°', label: 'Ocean Views' },
]

const FEATURES = [
  { icon: Award, title: 'Award-Winning Hotel', desc: 'Recognized globally for unparalleled luxury and service excellence.' },
  { icon: Shield, title: 'Best Price Guarantee', desc: 'Book direct and we\'ll match any lower price found online.' },
  { icon: Clock, title: '24/7 Concierge', desc: 'Our dedicated team is always available to fulfill your every wish.' },
  { icon: Star, title: '5-Star Experience', desc: 'Every detail curated to provide an unforgettable stay.' },
]

export default function Home() {
  const navigate = useNavigate()
  const { updateBooking } = useBooking()
  const [checkIn, setCheckIn] = useState(null)
  const [checkOut, setCheckOut] = useState(null)
  const [guests, setGuests] = useState(2)

  const handleSearch = () => {
    if (!checkIn || !checkOut) {
      toast.error('Please select check-in and check-out dates')
      return
    }
    updateBooking({ checkIn, checkOut, guests })
    navigate('/rooms')
  }

  return (
    <div>
      {/* HERO */}
      <section style={{
        minHeight: '100vh', position: 'relative',
        display: 'flex', alignItems: 'center',
        background: 'linear-gradient(135deg, #0A0A0A 0%, #111111 50%, #0A0A0A 100%)',
        overflow: 'hidden',
      }}>
        {/* Background image */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'url(https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1600&q=80)',
          backgroundSize: 'cover', backgroundPosition: 'center',
          opacity: 0.25,
        }} />
        {/* Gradient overlay */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to right, rgba(10,10,10,0.95) 40%, rgba(10,10,10,0.5) 100%)',
        }} />

        <div className="container" style={{ position: 'relative', zIndex: 1, paddingTop: 100 }}>
          <div style={{ maxWidth: 700 }}>
            <div className="overline" style={{ marginBottom: 24, animation: 'fadeUp 0.7s ease forwards' }}>
              ✦ Welcome to Aurum Grand
            </div>
            <h1 className="display-heading" style={{
              fontSize: 'clamp(3rem, 7vw, 6rem)',
              marginBottom: 24,
              animation: 'fadeUp 0.7s ease 0.15s both',
            }}>
              Where Luxury<br />
              <span style={{ color: 'var(--gold)', fontStyle: 'italic' }}>Meets Perfection</span>
            </h1>
            <p style={{
              color: 'var(--gray-light)', fontSize: 17, lineHeight: 1.8, maxWidth: 520,
              marginBottom: 48, fontWeight: 300,
              animation: 'fadeUp 0.7s ease 0.3s both',
            }}>
              Immerse yourself in timeless elegance. A sanctuary where every detail is crafted for those who demand nothing but the finest.
            </p>

            {/* Booking Bar */}
            <div style={{
              background: 'rgba(10,10,10,0.8)',
              border: '1px solid rgba(201,168,76,0.25)',
              borderRadius: 12, padding: 24,
              backdropFilter: 'blur(20px)',
              animation: 'fadeUp 0.7s ease 0.45s both',
            }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 16, marginBottom: 16 }}>
                <div className="form-group">
                  <label className="form-label">Check In</label>
                  <DatePicker
                    selected={checkIn}
                    onChange={setCheckIn}
                    minDate={new Date()}
                    placeholderText="Select date"
                    className="form-input"
                    wrapperClassName="datepicker-wrapper"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Check Out</label>
                  <DatePicker
                    selected={checkOut}
                    onChange={setCheckOut}
                    minDate={checkIn || new Date()}
                    placeholderText="Select date"
                    className="form-input"
                    wrapperClassName="datepicker-wrapper"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Guests</label>
                  <select
                    value={guests}
                    onChange={e => setGuests(Number(e.target.value))}
                    className="form-input"
                    style={{ appearance: 'none' }}
                  >
                    {[1,2,3,4,5,6].map(n => <option key={n} value={n}>{n} Guest{n>1?'s':''}</option>)}
                  </select>
                </div>
              </div>
              <button className="btn-primary" onClick={handleSearch} style={{ width: '100%', justifyContent: 'center', fontSize: 13 }}>
                Search Availability
              </button>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{
          position: 'absolute', bottom: 32, left: '50%', transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
          color: 'var(--gray)', fontSize: 10, letterSpacing: 2, textTransform: 'uppercase',
          animation: 'fadeIn 1s ease 1s both',
        }}>
          <span>Scroll</span>
          <ChevronDown size={16} style={{ animation: 'bounce 2s infinite' }} />
        </div>

        <style>{`
          @keyframes bounce { 0%,100%{transform:translateY(0)} 50%{transform:translateY(6px)} }
          .datepicker-wrapper { width: 100%; }
          .react-datepicker { background: var(--dark-2) !important; border-color: rgba(201,168,76,0.3) !important; font-family: var(--font-body) !important; }
          .react-datepicker__header { background: var(--dark-3) !important; border-color: rgba(201,168,76,0.2) !important; }
          .react-datepicker__current-month, .react-datepicker__day-name { color: var(--gold) !important; }
          .react-datepicker__day { color: var(--white) !important; }
          .react-datepicker__day:hover { background: rgba(201,168,76,0.2) !important; }
          .react-datepicker__day--selected { background: var(--gold) !important; color: var(--black) !important; }
          .react-datepicker__day--disabled { color: var(--gray) !important; opacity: 0.4; }
        `}</style>
      </section>

      {/* STATS */}
      <section style={{ padding: '40px 0', background: 'var(--dark)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 0 }}>
            {STATS.map((s, i) => (
              <div key={i} style={{
                textAlign: 'center', padding: '20px 0',
                borderRight: i < STATS.length - 1 ? '1px solid rgba(255,255,255,0.06)' : 'none',
              }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 36, color: 'var(--gold)', marginBottom: 4 }}>
                  {s.value}
                </div>
                <div style={{ fontSize: 11, letterSpacing: 2, color: 'var(--gray)', textTransform: 'uppercase' }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED ROOMS */}
      <section className="section">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 60 }}>
            <div className="overline" style={{ marginBottom: 12 }}>Accommodations</div>
            <h2 className="section-heading" style={{ marginBottom: 16 }}>Rooms & Suites</h2>
            <div className="divider" />
            <p style={{ color: 'var(--gray)', maxWidth: 500, margin: '16px auto 0', fontSize: 14 }}>
              Each room is a masterpiece of design and comfort, offering everything you need for an extraordinary stay.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 28 }}>
            {ROOMS.slice(0, 3).map(room => (
              <RoomCard key={room.id} room={room} />
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: 48 }}>
            <Link to="/rooms" className="btn-outline">View All Rooms</Link>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="section" style={{ background: 'var(--dark)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'center' }}>
            <div>
              <div className="overline" style={{ marginBottom: 16 }}>Why Aurum Grand</div>
              <h2 className="section-heading" style={{ marginBottom: 16 }}>The Art of <em>Perfect</em> Hospitality</h2>
              <div className="divider divider-left" style={{ marginBottom: 24 }} />
              <p style={{ color: 'var(--gray)', lineHeight: 1.8, marginBottom: 32, fontSize: 14 }}>
                For over 25 years, Aurum Grand has set the standard for luxury hospitality. Our philosophy is simple: every guest deserves to feel like royalty from the moment they arrive to the moment they leave.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
                {FEATURES.map(({ icon: Icon, title, desc }) => (
                  <div key={title} style={{ padding: 20, borderRadius: 8, border: '1px solid rgba(201,168,76,0.1)', transition: 'var(--transition)' }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(201,168,76,0.3)'}
                  onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(201,168,76,0.1)'}
                  >
                    <Icon size={20} color="var(--gold)" style={{ marginBottom: 12 }} />
                    <h4 style={{ fontSize: 14, fontWeight: 500, marginBottom: 6 }}>{title}</h4>
                    <p style={{ color: 'var(--gray)', fontSize: 12, lineHeight: 1.6 }}>{desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ position: 'relative' }}>
              <img
                src="https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=600&q=80"
                alt="Hotel lobby"
                style={{ width: '100%', height: 500, objectFit: 'cover', borderRadius: 12 }}
              />
              <div style={{
                position: 'absolute', bottom: -24, left: -24,
                background: 'var(--dark-2)', border: '1px solid var(--glass-border)',
                borderRadius: 8, padding: '20px 24px', backdropFilter: 'blur(10px)',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="var(--gold)" color="var(--gold)" />)}
                </div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, marginBottom: 4 }}>
                  "Absolutely stunning stay"
                </div>
                <div style={{ fontSize: 12, color: 'var(--gray)' }}>— Sarah K., New York</div>
              </div>
            </div>
          </div>
        </div>
        <style>{`@media(max-width:768px){.container > div { grid-template-columns: 1fr !important; }}`}</style>
      </section>

      {/* CTA SECTION */}
      <section style={{
        padding: '100px 0',
        background: 'linear-gradient(135deg, var(--dark-2) 0%, var(--dark) 100%)',
        textAlign: 'center',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'url(https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1400&q=80)',
          backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.1,
        }} />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="overline" style={{ marginBottom: 16 }}>Limited Availability</div>
          <h2 className="section-heading" style={{ marginBottom: 24 }}>
            Reserve Your <em>Extraordinary</em> Experience
          </h2>
          <p style={{ color: 'var(--gray)', maxWidth: 480, margin: '0 auto 40px', lineHeight: 1.8 }}>
            Join our exclusive guests and discover why Aurum Grand is the address of choice for discerning travelers worldwide.
          </p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/rooms" className="btn-primary">Explore Rooms</Link>
            <Link to="/contact" className="btn-outline">Contact Us</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
