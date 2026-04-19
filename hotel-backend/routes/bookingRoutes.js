const express = require('express')
const router = express.Router()
const {
  createBooking,
  getUserBookings,
  getBookingById,
  cancelBooking,
} = require('../controllers/bookingController')
const { protect } = require('../middleware/authMiddleware')

router.use(protect)

router.post('/', createBooking)
router.get('/user', getUserBookings)
router.get('/:id', getBookingById)
router.patch('/:id/cancel', cancelBooking)

module.exports = router
