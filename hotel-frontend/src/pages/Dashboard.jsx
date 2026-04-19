import { useState, useEffect } from 'react'
import { useAuth } from '../auth/AuthContext'
import { getUserBookings } from '../api/bookingApi'
import { User, Calendar, CreditCard, LogOut, Clock, CheckCircle, XCircle } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'

const STATUS_CONFIG = {
  pending: { color: '#f59e0b', icon: Clock, label: 'Pending' },
  confirmed: { color: '#10b981', icon: CheckCircle, label: 'Confirmed' },
  cancelled: { color: '#ef4444', icon: XCircle, label: 'Cancelled' },
  completed: { color: 'var(--gold)', icon: CheckCircle, label: 'Completed' },
}

export default function Dashboard() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('bookings')

  useEffect(() => {
    getUserBookings()
      .then(data => setBookings(data))
      .catch(() => toast.error('Failed to load bookings'))
      .finally(() => setLoading(false))
  }, [])

  const handleLogout = () => {
    logout()
    toast.success('Signed out')
    navigate('/')
  }

  const totalSpent = bookings.reduce((sum, b) => sum + (b.totalPrice || 0), 0)

  return (
    <div style={{ paddingTop: 100, minHeight: '100vh' }}>
      {/* Header */}
      <section style={{ padding: '60px 0 40px', background: 'var(--dark)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 20 }}>
          <div>
            <div className="overline" style={{ marginBottom: 8 }}>Member Portal</div>
            <h1 className="section-heading">Welcome, <em style={{ color: 'var(--gold)' }}>{user?.name?.split(' ')[0]}</em></h1>
          </div>
          <button onClick={handleLogout} className="btn-outline" style={{ fontSize: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
            <LogOut size={14} /> Sign Out
          </button>
        </div>
      </section>

      <div className="container" style={{ padding: '48px 24px' }}>
        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 20, marginBottom: 48 }}>
          {[
            { icon: Calendar, label: 'Total Bookings', value: bookings.length, color: 'var(--gold)' },
            { icon: CreditCard, label: 'Total Spent', value: `$${totalSpent.toLocaleString()}`, color: '#10b981' },
            { icon: CheckCircle, label: 'Completed Stays', value: bookings.filter(b => b.status === 'completed').length, color: '#6366f1' },
            { icon: User, label: 'Member Since', value: new Date(user?.createdAt || Date.now()).getFullYear(), color: '#f59e0b' },
          ].map(({ icon: Icon, label, value, color }) => (
            <div key={label} className="glass-card" style={{ padding: 24 }}>
              <Icon size={20} color={color} style={{ marginBottom: 12 }} />
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 28, color, marginBottom: 4 }}>{value}</div>
              <div style={{ fontSize: 12, color: 'var(--gray)', letterSpacing: 1 }}>{label}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: 0, borderBottom: '1px solid rgba(255,255,255,0.08)', marginBottom: 32 }}>
          {[
            { id: 'bookings', label: 'My Bookings' },
            { id: 'profile', label: 'Profile' },
          ].map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{
              padding: '12px 28px', background: 'none',
              border: 'none', borderBottom: activeTab === tab.id ? '2px solid var(--gold)' : '2px solid transparent',
              color: activeTab === tab.id ? 'var(--gold)' : 'var(--gray)',
              fontSize: 13, fontWeight: 500, letterSpacing: 1, textTransform: 'uppercase',
              cursor: 'pointer', transition: 'var(--transition)',
            }}>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Bookings Tab */}
        {activeTab === 'bookings' && (
          <div>
            {loading ? (
              <div className="page-loader"><div className="spinner" /></div>
            ) : bookings.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '60px 0' }}>
                <Calendar size={40} color="var(--gray)" style={{ margin: '0 auto 16px' }} />
                <p style={{ color: 'var(--gray)', marginBottom: 24 }}>No bookings yet.</p>
                <button className="btn-primary" onClick={() => navigate('/rooms')}>Browse Rooms</button>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {bookings.map(booking => {
                  const status = STATUS_CONFIG[booking.status] || STATUS_CONFIG.pending
                  const StatusIcon = status.icon
                  return (
                    <div key={booking._id} className="glass-card" style={{ padding: 24, display: 'grid', gridTemplateColumns: '80px 1fr auto', gap: 20, alignItems: 'center' }}>
                      <div style={{
                        width: 80, height: 60, borderRadius: 6, overflow: 'hidden',
                        background: 'var(--dark-3)',
                      }}>
                        <img
                          src={`https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=200&q=70`}
                          alt={booking.roomName}
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                      </div>
                      <div>
                        <div style={{ fontSize: 16, fontWeight: 500, marginBottom: 4 }}>{booking.roomName}</div>
                        <div style={{ fontSize: 12, color: 'var(--gray)', marginBottom: 6 }}>
                          {new Date(booking.checkIn).toLocaleDateString()} → {new Date(booking.checkOut).toLocaleDateString()} · {booking.nights} nights · {booking.guests} guests
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          <StatusIcon size={13} color={status.color} />
                          <span style={{ fontSize: 12, color: status.color, fontWeight: 500 }}>{status.label}</span>
                        </div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontFamily: 'var(--font-display)', fontSize: 24, color: 'var(--gold)' }}>${booking.totalPrice}</div>
                        <div style={{ fontSize: 11, color: 'var(--gray)' }}>{new Date(booking.createdAt).toLocaleDateString()}</div>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        )}

        {/* Profile Tab */}
        {activeTab === 'profile' && (
          <div style={{ maxWidth: 500 }}>
            <div className="glass-card" style={{ padding: 32 }}>
              <div style={{
                width: 72, height: 72, borderRadius: '50%',
                background: 'rgba(201,168,76,0.15)',
                border: '2px solid var(--gold)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: 24,
                fontFamily: 'var(--font-display)', fontSize: 28, color: 'var(--gold)',
              }}>
                {user?.name?.[0]?.toUpperCase()}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                {[
                  { label: 'Full Name', value: user?.name },
                  { label: 'Email Address', value: user?.email },
                  { label: 'Member Since', value: new Date(user?.createdAt || Date.now()).toLocaleDateString() },
                ].map(({ label, value }) => (
                  <div key={label}>
                    <div className="form-label" style={{ marginBottom: 6 }}>{label}</div>
                    <div style={{ padding: '12px 16px', background: 'rgba(255,255,255,0.04)', borderRadius: 4, border: '1px solid rgba(255,255,255,0.08)', fontSize: 14 }}>{value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
