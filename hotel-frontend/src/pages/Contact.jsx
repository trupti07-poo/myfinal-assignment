import { useState } from 'react'
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react'
import toast from 'react-hot-toast'

const CONTACT_INFO = [
  { icon: MapPin, title: 'Address', lines: ['5 Palace Boulevard', 'Manhattan, NY 10001'] },
  { icon: Phone, title: 'Phone', lines: ['+1 (212) 555-8000', '+1 (212) 555-8001 (Reservations)'] },
  { icon: Mail, title: 'Email', lines: ['reservations@aurumgrand.com', 'concierge@aurumgrand.com'] },
  { icon: Clock, title: 'Hours', lines: ['Front Desk: 24/7', 'Reservations: 8am – 10pm'] },
]

const FAQ = [
  { q: 'What is the check-in time?', a: 'Standard check-in is 3:00 PM. Early check-in from 12:00 PM is available upon request, subject to availability.' },
  { q: 'Is parking available?', a: 'Yes, we offer complimentary valet parking for all guests. Self-parking is also available in our secure underground garage.' },
  { q: 'Do you accept pets?', a: 'We welcome small pets (under 15kg) in our pet-friendly rooms. A $100 pet fee per stay applies. Please inform us when booking.' },
  { q: 'What is the cancellation policy?', a: 'Free cancellation up to 48 hours before check-in for most rates. Some promotional rates may have different policies.' },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' })
  const [loading, setLoading] = useState(false)
  const [openFaq, setOpenFaq] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) { toast.error('Please fill required fields'); return }
    setLoading(true)
    await new Promise(r => setTimeout(r, 1200))
    toast.success('Message sent! We\'ll be in touch within 24 hours.')
    setForm({ name: '', email: '', phone: '', subject: '', message: '' })
    setLoading(false)
  }

  return (
    <div style={{ paddingTop: 100, minHeight: '100vh' }}>
      <section style={{ padding: '80px 0 60px', background: 'var(--dark)', textAlign: 'center' }}>
        <div className="container">
          <div className="overline" style={{ marginBottom: 12 }}>Get in Touch</div>
          <h1 className="section-heading" style={{ marginBottom: 16 }}>Contact Us</h1>
          <div className="divider" />
          <p style={{ color: 'var(--gray)', maxWidth: 480, margin: '20px auto 0', fontSize: 14 }}>
            Our dedicated team is available around the clock to assist with reservations, inquiries, and special requests.
          </p>
        </div>
      </section>

      {/* Contact info bar */}
      <section style={{ padding: '32px 0', background: 'var(--dark-2)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 32 }}>
            {CONTACT_INFO.map(({ icon: Icon, title, lines }) => (
              <div key={title} style={{ display: 'flex', gap: 14 }}>
                <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'rgba(201,168,76,0.1)', border: '1px solid rgba(201,168,76,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Icon size={16} color="var(--gold)" />
                </div>
                <div>
                  <div style={{ fontSize: 11, color: 'var(--gold)', letterSpacing: 2, textTransform: 'uppercase', marginBottom: 4 }}>{title}</div>
                  {lines.map(l => <div key={l} style={{ fontSize: 13, color: 'var(--gray-light)', lineHeight: 1.6 }}>{l}</div>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'start' }}>
            {/* Contact Form */}
            <div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 28, marginBottom: 8 }}>Send a Message</h2>
              <p style={{ color: 'var(--gray)', fontSize: 13, marginBottom: 32 }}>We respond to all inquiries within 24 hours.</p>
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                  <div className="form-group">
                    <label className="form-label">Name *</label>
                    <input type="text" value={form.name} onChange={e => setForm(p => ({...p, name: e.target.value}))} placeholder="Your name" className="form-input" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Email *</label>
                    <input type="email" value={form.email} onChange={e => setForm(p => ({...p, email: e.target.value}))} placeholder="your@email.com" className="form-input" />
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                  <div className="form-group">
                    <label className="form-label">Phone</label>
                    <input type="tel" value={form.phone} onChange={e => setForm(p => ({...p, phone: e.target.value}))} placeholder="+1 (000) 000-0000" className="form-input" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Subject</label>
                    <select value={form.subject} onChange={e => setForm(p => ({...p, subject: e.target.value}))} className="form-input">
                      <option value="">Select subject</option>
                      <option>Room Reservation</option>
                      <option>Special Occasion</option>
                      <option>Event Inquiry</option>
                      <option>Feedback</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Message *</label>
                  <textarea value={form.message} onChange={e => setForm(p => ({...p, message: e.target.value}))}
                    placeholder="How can we help you?" className="form-input" rows={5} style={{ resize: 'vertical' }} />
                </div>
                <button type="submit" className="btn-primary" disabled={loading} style={{ width: 'fit-content', fontSize: 13 }}>
                  {loading ? 'Sending...' : <><Send size={14} /> Send Message</>}
                </button>
              </form>
            </div>

            {/* Map + FAQ */}
            <div>
              {/* Map placeholder */}
              <div style={{
                height: 280, borderRadius: 12, overflow: 'hidden', marginBottom: 40,
                background: 'var(--dark-2)', border: '1px solid rgba(255,255,255,0.06)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexDirection: 'column', gap: 12,
              }}>
                <MapPin size={36} color="var(--gold)" />
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 20 }}>5 Palace Boulevard</div>
                <div style={{ fontSize: 13, color: 'var(--gray)' }}>Manhattan, New York</div>
                <a href="https://maps.google.com" target="_blank" rel="noreferrer" className="btn-outline" style={{ fontSize: 11, padding: '8px 20px', marginTop: 8 }}>
                  Open in Maps
                </a>
              </div>

              {/* FAQ */}
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 24, marginBottom: 20 }}>Frequently Asked</h3>
              {FAQ.map((faq, i) => (
                <div key={i} style={{
                  borderBottom: '1px solid rgba(255,255,255,0.06)',
                  overflow: 'hidden',
                }}>
                  <button onClick={() => setOpenFaq(openFaq === i ? null : i)} style={{
                    width: '100%', textAlign: 'left', padding: '16px 0',
                    background: 'none', border: 'none', color: 'var(--white)',
                    fontSize: 14, fontWeight: 500, cursor: 'pointer',
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  }}>
                    {faq.q}
                    <span style={{ color: 'var(--gold)', transform: openFaq === i ? 'rotate(45deg)' : 'rotate(0)', transition: 'transform 0.3s', fontSize: 20, lineHeight: 1 }}>+</span>
                  </button>
                  {openFaq === i && (
                    <p style={{ color: 'var(--gray)', fontSize: 13, lineHeight: 1.8, paddingBottom: 16 }}>{faq.a}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <style>{`@media(max-width:768px){.container > div{grid-template-columns:1fr !important;}}`}</style>
    </div>
  )
}
