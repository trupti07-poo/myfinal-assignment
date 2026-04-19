import { useState } from 'react'
import { X, ZoomIn, ChevronLeft, ChevronRight } from 'lucide-react'

const GALLERY_IMAGES = [
  { src: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=900&q=80', category: 'lobby', title: 'Grand Lobby' },
  { src: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=900&q=80', category: 'rooms', title: 'Deluxe King Room' },
  { src: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=900&q=80', category: 'rooms', title: 'Executive Suite' },
  { src: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=900&q=80', category: 'pool', title: 'Infinity Pool' },
  { src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900&q=80', category: 'dining', title: 'Signature Restaurant' },
  { src: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=900&q=80', category: 'spa', title: 'Aurum Spa' },
  { src: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=900&q=80', category: 'rooms', title: 'Penthouse Suite' },
  { src: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=900&q=80', category: 'dining', title: 'Whisky Bar' },
  { src: 'https://images.unsplash.com/photo-1602002418082-a4443e081dd1?w=900&q=80', category: 'pool', title: 'Garden Villa Pool' },
  { src: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=900&q=80', category: 'fitness', title: 'Fitness Center' },
  { src: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=900&q=80', category: 'rooms', title: 'Classic Room' },
  { src: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=900&q=80', category: 'rooms', title: 'Junior Suite' },
]

const CATS = ['all', 'lobby', 'rooms', 'pool', 'dining', 'spa', 'fitness']

export default function Gallery() {
  const [cat, setCat] = useState('all')
  const [modal, setModal] = useState(null)

  const filtered = cat === 'all' ? GALLERY_IMAGES : GALLERY_IMAGES.filter(i => i.category === cat)

  const navigate = (dir) => {
    const idx = filtered.findIndex(i => i === modal)
    if (dir === 'prev') setModal(filtered[(idx - 1 + filtered.length) % filtered.length])
    else setModal(filtered[(idx + 1) % filtered.length])
  }

  return (
    <div style={{ paddingTop: 100, minHeight: '100vh' }}>
      <section style={{ padding: '80px 0 60px', background: 'var(--dark)', textAlign: 'center' }}>
        <div className="container">
          <div className="overline" style={{ marginBottom: 12 }}>Visual Journey</div>
          <h1 className="section-heading" style={{ marginBottom: 16 }}>Our Gallery</h1>
          <div className="divider" />
        </div>
      </section>

      {/* Filter */}
      <section style={{ padding: '24px 0', background: 'var(--dark-2)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="container" style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
          {CATS.map(c => (
            <button key={c} onClick={() => setCat(c)} style={{
              padding: '8px 20px', borderRadius: 20, cursor: 'pointer',
              fontSize: 12, fontWeight: 500, letterSpacing: 1, textTransform: 'capitalize',
              border: cat === c ? '1px solid var(--gold)' : '1px solid rgba(255,255,255,0.1)',
              background: cat === c ? 'var(--gold)' : 'transparent',
              color: cat === c ? 'var(--black)' : 'var(--gray)',
              transition: 'var(--transition)',
            }}>
              {c}
            </button>
          ))}
        </div>
      </section>

      {/* Masonry Grid */}
      <section className="section">
        <div className="container">
          <div style={{
            columns: '3 280px', gap: 16,
          }}>
            {filtered.map((img, i) => (
              <div key={img.src + i} style={{
                breakInside: 'avoid', marginBottom: 16, position: 'relative',
                cursor: 'pointer', borderRadius: 8, overflow: 'hidden',
                border: '1px solid rgba(255,255,255,0.06)',
              }}
              onClick={() => setModal(img)}
              >
                <img src={img.src} alt={img.title}
                  style={{ width: '100%', display: 'block', transition: 'transform 0.5s' }}
                  onMouseEnter={e => { e.target.style.transform = 'scale(1.03)'; e.currentTarget.querySelector('.overlay').style.opacity = 1 }}
                  onMouseLeave={e => { e.target.style.transform = 'scale(1)'; e.currentTarget.querySelector('.overlay').style.opacity = 0 }}
                />
                <div className="overlay" style={{
                  position: 'absolute', inset: 0,
                  background: 'rgba(0,0,0,0.5)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  opacity: 0, transition: 'opacity 0.3s',
                  flexDirection: 'column', gap: 8,
                }}>
                  <ZoomIn size={28} color="var(--gold)" />
                  <span style={{ color: 'var(--white)', fontSize: 13, fontWeight: 500 }}>{img.title}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {modal && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 2000,
          background: 'rgba(0,0,0,0.95)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: 20,
        }}
        onClick={() => setModal(null)}
        >
          <button onClick={e => { e.stopPropagation(); setModal(null) }} style={{
            position: 'absolute', top: 20, right: 20,
            background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: '50%',
            width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'var(--white)', cursor: 'pointer',
          }}>
            <X size={20} />
          </button>
          <button onClick={e => { e.stopPropagation(); navigate('prev') }} style={{
            position: 'absolute', left: 20, top: '50%', transform: 'translateY(-50%)',
            background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: '50%',
            width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'var(--white)', cursor: 'pointer',
          }}>
            <ChevronLeft size={20} />
          </button>
          <img src={modal.src.replace('w=900', 'w=1400')} alt={modal.title}
            style={{ maxWidth: '90vw', maxHeight: '90vh', objectFit: 'contain', borderRadius: 8 }}
            onClick={e => e.stopPropagation()}
          />
          <button onClick={e => { e.stopPropagation(); navigate('next') }} style={{
            position: 'absolute', right: 20, top: '50%', transform: 'translateY(-50%)',
            background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: '50%',
            width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'var(--white)', cursor: 'pointer',
          }}>
            <ChevronRight size={20} />
          </button>
          <div style={{ position: 'absolute', bottom: 24, left: '50%', transform: 'translateX(-50%)', color: 'var(--gray)', fontSize: 13 }}>
            {modal.title}
          </div>
        </div>
      )}
    </div>
  )
}
