const Booking = require('../models/Booking')

// POST /api/bookings
const createBooking = async (req, res) => {
  try {
    const {
      roomId, roomName, checkIn, checkOut,
      guests, nights, pricePerNight, totalPrice, specialRequests
    } = req.body

    if (!roomId || !checkIn || !checkOut || !totalPrice) {
      return res.status(400).json({ message: 'Missing required booking fields' })
    }

    const checkInDate = new Date(checkIn)
    const checkOutDate = new Date(checkOut)
    if (checkInDate >= checkOutDate) {
      return res.status(400).json({ message: 'Check-out must be after check-in' })
    }

    const booking = await Booking.create({
      user: req.user._id,
      roomId, roomName,
      checkIn: checkInDate,
      checkOut: checkOutDate,
      guests, nights, pricePerNight, totalPrice,
      specialRequests,
    })

    res.status(201).json(booking)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// GET /api/bookings/user
const getUserBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .sort({ createdAt: -1 })
    res.json(bookings)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// GET /api/bookings/:id
const getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id).populate('user', 'name email')
    if (!booking) return res.status(404).json({ message: 'Booking not found' })
    if (booking.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied' })
    }
    res.json(booking)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// PATCH /api/bookings/:id/cancel
const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
    if (!booking) return res.status(404).json({ message: 'Booking not found' })
    if (booking.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Access denied' })
    }
    if (booking.status === 'cancelled') {
      return res.status(400).json({ message: 'Booking already cancelled' })
    }
    booking.status = 'cancelled'
    await booking.save()
    res.json({ message: 'Booking cancelled', booking })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

module.exports = { createBooking, getUserBookings, getBookingById, cancelBooking }
