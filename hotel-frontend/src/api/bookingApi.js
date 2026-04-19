import axios from 'axios'

export const createBooking = async (bookingData) => {
  const res = await axios.post('/api/bookings', bookingData)
  return res.data
}

export const getUserBookings = async () => {
  const res = await axios.get('/api/bookings/user')
  return res.data
}

export const createCheckoutSession = async (bookingId, amount) => {
  const res = await axios.post('/api/payment/create-checkout-session', { bookingId, amount })
  return res.data
}
