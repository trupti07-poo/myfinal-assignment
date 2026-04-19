import { useNavigate } from 'react-router-dom'
import { useBooking } from '../context/BookingContext'
import { Users, Maximize2, BedDouble, Star } from 'lucide-react'
import toast from 'react-hot-toast'

export default function RoomCard({ room }) {
  const navigate = useNavigate()
  const { updateBooking } = useBooking()

  const handleBook = () => {
    updateBooking({ room })
    navigate('/booking')
    toast.success(`${room.name} selected!`)
  }

  return (
    <div style={{
      background: 'var(--dark-2)',
      border: '1px solid rgba(255,255,255,0.06)',
      borderRadius: 12,
      overflow: 'hidden',
      transition: 'transform 0.3s ease, box-shadow 0.3s ease',
      cursor: 'pointer',
    }}
    onMouseEnter={e => {
      e.currentTarget.style.transform = 'translateY(-6px)'
      e.currentTarget.style.boxShadow = '0 20px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(201,168,76,0.2)'
    }}
    onMouseLeave={e => {
      e.currentTarget.style.transform = 'translateY(0)'
      e.currentTarget.style.boxShadow = 'none'
    }}
    >
      {/* Image */}
      <div style={{ position: 'relative', overflow: 'hidden', height: 240 }}>
        <img
          src={room.image}
          alt={room.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
          onMouseEnter={e => e.target.style.transform = 'scale(1.05)'}
          onMouseLeave={e => e.target.style.transform = 'scale(1)'}
        />
        {room.tag && (
          <span style={{
            position: 'absolute', top: 16, left: 16,
            background: 'var(--gold)', color: 'var(--black)',
            fontSize: 10, fontWeight: 600, letterSpacing: 2,
            textTransform: 'uppercase', padding: '5px 12px', borderRadius: 2,
          }}>
            {room.tag}
          </span>
        )}
        <div style={{
          position: 'absolute', bottom: 16, right: 16,
          background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)',
          border: '1px solid rgba(201,168,76,0.3)',
          padding: '6px 12px', borderRadius: 4,
          display: 'flex', alignItems: 'center', gap: 4,
        }}>
          <Star size={12} fill="var(--gold)" color="var(--gold)" />
          <span style={{ color: 'var(--gold)', fontSize: 12, fontWeight: 500 }}>4.9</span>
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: 24 }}>
        <h3 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 22, fontWeight: 400,
          color: 'var(--white)', marginBottom: 8,
        }}>
          {room.name}
        </h3>
        <p style={{ color: 'var(--gray)', fontSize: 13, lineHeight: 1.7, marginBottom: 20 }}>
          {room.description}
        </p>

        {/* Stats */}
        <div style={{ display: 'flex', gap: 20, marginBottom: 20 }}>
          {[
            { icon: Maximize2, text: `${room.size} m²` },
            { icon: Users, text: `${room.capacity} Guests` },
            { icon: BedDouble, text: room.bed },
          ].map(({ icon: Icon, text }) => (
            <div key={text} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <Icon size={13} color="var(--gold)" />
              <span style={{ fontSize: 12, color: 'var(--gray)' }}>{text}</span>
            </div>
          ))}
        </div>

        {/* Amenities */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 24 }}>
          {room.amenities.slice(0, 4).map(a => (
            <span key={a} style={{
              fontSize: 11, padding: '4px 10px',
              background: 'rgba(201,168,76,0.08)',
              border: '1px solid rgba(201,168,76,0.2)',
              borderRadius: 20, color: 'var(--gold-light)',
              fontWeight: 400,
            }}>
              {a}
            </span>
          ))}
        </div>

        {/* Price + CTA */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <span style={{ color: 'var(--gray)', fontSize: 11 }}>From</span>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: 28, color: 'var(--gold)', fontWeight: 300 }}>
                ${room.price}
              </span>
              <span style={{ color: 'var(--gray)', fontSize: 12 }}>/night</span>
            </div>
          </div>
          <button className="btn-primary" onClick={handleBook} style={{ fontSize: 11, padding: '10px 20px' }}>
            Book Now
          </button>
        </div>
      </div>
    </div>
  )
}
