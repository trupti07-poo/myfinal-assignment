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
    if (!form.name || !form.email || !form.message) { 
      toast.error('Please fill required fields'); 
      return 
    }
    setLoading(true)
    await new Promise(r => setTimeout(r, 1200))
    toast.success('Message sent! We\'ll be in touch within 24 hours.')
    setForm({ name: '', email: '', phone: '', subject: '', message: '' })
    setLoading(false)
  }

  return (
    <div style={{ paddingTop: 100, minHeight: '100vh' }}>
      
      {/* Header */}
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

      {/* Contact Info */}
      <section style={{ padding: '32px 0', background: 'var(--dark-2)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 32 }}>
            {CONTACT_INFO.map(({ icon: Icon, title, lines }) => (
              <div key={title} style={{ display: 'flex', gap: 14 }}>
                <div style={{
                  width: 40, height: 40, borderRadius: '50%',
                  background: 'rgba(201,168,76,0.1)',
                  border: '1px solid rgba(201,168,76,0.3)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>
                  <Icon size={16} color="var(--gold)" />
                </div>
                <div>
                  <div style={{ fontSize: 11, color: 'var(--gold)', letterSpacing: 2, textTransform: 'uppercase' }}>{title}</div>
                  {lines.map(l => <div key={l} style={{ fontSize: 13, color: 'var(--gray-light)' }}>{l}</div>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Section */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60 }}>

            {/* Form */}
            <div>
              <h2 style={{ fontSize: 28 }}>Send a Message</h2>

              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                <input type="text" placeholder="Name" value={form.name}
                  onChange={e => setForm(p => ({...p, name: e.target.value}))} className="form-input" />

                <input type="email" placeholder="Email" value={form.email}
                  onChange={e => setForm(p => ({...p, email: e.target.value}))} className="form-input" />

                <textarea placeholder="Message" value={form.message}
                  onChange={e => setForm(p => ({...p, message: e.target.value}))}
                  className="form-input" />

                <button type="submit" className="btn-primary">
                  {loading ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>

            {/* FAQ */}
            <div>
              <h3 style={{ fontSize: 24, marginBottom: 20 }}>Frequently Asked</h3>

              {FAQ.map((faq, i) => (
                <div
                  key={i}
                  className="faq-item"
                  style={{
                    borderBottom: '1px solid rgba(255,255,255,0.06)',
                    transition: 'all 0.3s ease'
                  }}
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    onMouseEnter={() => setOpenFaq(i)}
                    onMouseLeave={() => setOpenFaq(null)}
                    className="faq-button"
                    style={{
                      width: '100%',
                      textAlign: 'left',
                      padding: '16px 0',
                      background: 'none',
                      border: 'none',
                      color: 'var(--white)',
                      cursor: 'pointer',
                      display: 'flex',
                      justifyContent: 'space-between'
                    }}
                  >
                    {faq.q}
                    <span style={{
                      color: 'var(--gold)',
                      transform: openFaq === i ? 'rotate(45deg)' : 'rotate(0)',
                      transition: '0.3s'
                    }}>+</span>
                  </button>

                  {openFaq === i && (
                    <p style={{ color: 'var(--gray)', paddingBottom: 10 }}>
                      {faq.a}
                    </p>
                  )}
                </div>
              ))}

            </div>
          </div>
        </div>
      </section>

      {/* Styles */}
      <style>{`
        .faq-item:hover {
          background: rgba(255,255,255,0.03);
          border-radius: 8px;
          padding: 0 10px;
        }

        .faq-button:hover {
          color: var(--gold);
        }

        @media(max-width:768px){
          .container > div{
            grid-template-columns:1fr !important;
          }
        }
      `}</style>

    </div>
  )
}