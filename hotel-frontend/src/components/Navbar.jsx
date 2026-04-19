import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'
import { Menu, X, User, LogOut, LayoutDashboard } from 'lucide-react'
import toast from 'react-hot-toast'

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/rooms', label: 'Rooms' },
  { to: '/amenities', label: 'Amenities' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/offers', label: 'Offers' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const { user, logout } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setUserMenuOpen(false)
  }, [location])

  const handleLogout = () => {
    logout()
    toast.success('Signed out successfully')
    navigate('/')
  }

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
      padding: scrolled ? '14px 0' : '24px 0',
      background: scrolled ? 'rgba(10,10,10,0.95)' : 'transparent',
      borderBottom: scrolled ? '1px solid rgba(201,168,76,0.15)' : '1px solid transparent',
      backdropFilter: scrolled ? 'blur(20px)' : 'none',
      transition: 'all 0.4s ease',
    }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 400, letterSpacing: 3, color: 'var(--gold)', lineHeight: 1 }}>
            AURUM
          </span>
          <span style={{ fontSize: 9, letterSpacing: 5, color: 'var(--gray)', textTransform: 'uppercase', fontWeight: 400 }}>
            Grand & Suites
          </span>
        </Link>

        {/* Desktop Links */}
        <ul style={{ display: 'flex', alignItems: 'center', gap: 32, listStyle: 'none', margin: 0 }}
            className="desktop-nav">
          {NAV_LINKS.map(link => (
            <li key={link.to}>
              <Link to={link.to} style={{
                fontSize: 12,
                fontWeight: 500,
                letterSpacing: 2,
                textTransform: 'uppercase',
                color: location.pathname === link.to ? 'var(--gold)' : 'var(--gray-light)',
                transition: 'color 0.2s',
                paddingBottom: 2,
                borderBottom: location.pathname === link.to ? '1px solid var(--gold)' : '1px solid transparent',
              }}
              onMouseEnter={e => e.target.style.color = 'var(--gold)'}
              onMouseLeave={e => e.target.style.color = location.pathname === link.to ? 'var(--gold)' : 'var(--gray-light)'}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Auth Area */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }} className="desktop-nav">
          {user ? (
            <div style={{ position: 'relative' }}>
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 8,
                  background: 'var(--glass)', border: '1px solid var(--glass-border)',
                  borderRadius: 40, padding: '8px 16px',
                  color: 'var(--white)', fontSize: 13, cursor: 'pointer',
                  transition: 'var(--transition)',
                }}
              >
                <User size={14} color="var(--gold)" />
                <span>{user.name?.split(' ')[0]}</span>
              </button>
              {userMenuOpen && (
                <div style={{
                  position: 'absolute', top: 'calc(100% + 8px)', right: 0,
                  background: 'var(--dark-2)', border: '1px solid var(--glass-border)',
                  borderRadius: 8, padding: '8px 0', minWidth: 180,
                  boxShadow: 'var(--shadow)',
                }}>
                  <button onClick={() => navigate('/dashboard')} style={{
                    display: 'flex', alignItems: 'center', gap: 10,
                    width: '100%', padding: '10px 16px',
                    background: 'none', border: 'none', color: 'var(--white)',
                    fontSize: 13, cursor: 'pointer', textAlign: 'left',
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(201,168,76,0.1)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'none'}
                  >
                    <LayoutDashboard size={14} color="var(--gold)" /> Dashboard
                  </button>
                  <button onClick={handleLogout} style={{
                    display: 'flex', alignItems: 'center', gap: 10,
                    width: '100%', padding: '10px 16px',
                    background: 'none', border: 'none', color: '#ef4444',
                    fontSize: 13, cursor: 'pointer', textAlign: 'left',
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(239,68,68,0.1)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'none'}
                  >
                    <LogOut size={14} /> Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link to="/login" className="btn-outline" style={{ padding: '10px 24px', fontSize: 12 }}>
                Sign In
              </Link>
              <Link to="/rooms" className="btn-primary" style={{ padding: '10px 24px', fontSize: 12 }}>
                Book Now
              </Link>
            </>
          )}
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="mobile-menu-btn"
          style={{ background: 'none', border: 'none', color: 'var(--white)', display: 'none' }}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div style={{
          background: 'rgba(10,10,10,0.98)', borderTop: '1px solid var(--glass-border)',
          padding: '20px 24px',
        }}>
          {NAV_LINKS.map(link => (
            <Link key={link.to} to={link.to} style={{
              display: 'block', padding: '12px 0',
              fontSize: 13, fontWeight: 500, letterSpacing: 2, textTransform: 'uppercase',
              color: location.pathname === link.to ? 'var(--gold)' : 'var(--gray-light)',
              borderBottom: '1px solid rgba(255,255,255,0.05)',
            }}>
              {link.label}
            </Link>
          ))}
          <div style={{ display: 'flex', gap: 12, marginTop: 20 }}>
            {user ? (
              <>
                <Link to="/dashboard" className="btn-outline" style={{ flex: 1, textAlign: 'center', fontSize: 11 }}>Dashboard</Link>
                <button onClick={handleLogout} className="btn-primary" style={{ flex: 1, fontSize: 11 }}>Sign Out</button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn-outline" style={{ flex: 1, textAlign: 'center', fontSize: 11 }}>Sign In</Link>
                <Link to="/rooms" className="btn-primary" style={{ flex: 1, textAlign: 'center', fontSize: 11 }}>Book Now</Link>
              </>
            )}
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 900px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
      `}</style>
    </nav>
  )
}
