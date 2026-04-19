const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY)
const Booking = require('../models/Booking')

// POST /api/payment/create-checkout-session
const createCheckoutSession = async (req, res) => {
  try {
    const { bookingId, amount } = req.body

    if (!bookingId || !amount) {
      return res.status(400).json({ message: 'Missing bookingId or amount' })
    }

    const booking = await Booking.findById(bookingId).populate('user', 'name email')
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' })
    }

    if (booking.user._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Access denied' })
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'payment',
      customer_email: req.user.email,
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: `Aurum Grand - ${booking.roomName}`,
              description: `${booking.nights} night${booking.nights > 1 ? 's' : ''} · ${new Date(booking.checkIn).toLocaleDateString()} - ${new Date(booking.checkOut).toLocaleDateString()}`,
              images: ['https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=500&q=80'],
            },
            unit_amount: Math.round(amount * 100), // Convert to cents
          },
          quantity: 1,
        },
      ],
      metadata: {
        bookingId: bookingId,
        userId: req.user._id.toString(),
      },
      success_url: `${process.env.FRONTEND_URL}/confirmation?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.FRONTEND_URL}/payment`,
    })

    // Store session ID on booking
    booking.stripeSessionId = session.id
    await booking.save()

    res.json({ sessionId: session.id, url: session.url })
  } catch (error) {
    console.error('Stripe error:', error.message)
    res.status(500).json({ message: error.message })
  }
}

// POST /api/payment/webhook
const stripeWebhook = async (req, res) => {
  const sig = req.headers['stripe-signature']
  let event

  try {
    event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET)
  } catch (err) {
    return res.status(400).json({ message: `Webhook error: ${err.message}` })
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object
    const bookingId = session.metadata.bookingId
    await Booking.findByIdAndUpdate(bookingId, {
      status: 'confirmed',
      paymentStatus: 'paid',
    })
    console.log(`✅ Payment confirmed for booking: ${bookingId}`)
  }

  res.json({ received: true })
}

// GET /api/payment/verify/:sessionId
const verifyPayment = async (req, res) => {
  try {
    const session = await stripe.checkout.sessions.retrieve(req.params.sessionId)
    if (session.payment_status === 'paid') {
      const booking = await Booking.findOne({ stripeSessionId: session.id })
      if (booking) {
        booking.status = 'confirmed'
        booking.paymentStatus = 'paid'
        await booking.save()
      }
      res.json({ paid: true, booking })
    } else {
      res.json({ paid: false })
    }
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

module.exports = { createCheckoutSession, stripeWebhook, verifyPayment }
