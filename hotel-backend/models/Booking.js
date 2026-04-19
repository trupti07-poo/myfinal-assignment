const mongoose = require('mongoose')

const bookingSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  roomId: {
    type: String,
    required: true,
  },
  roomName: {
    type: String,
    required: true,
  },
  checkIn: {
    type: Date,
    required: true,
  },
  checkOut: {
    type: Date,
    required: true,
  },
  guests: {
    type: Number,
    required: true,
    min: 1,
    max: 10,
  },
  nights: {
    type: Number,
    required: true,
  },
  pricePerNight: {
    type: Number,
    required: true,
  },
  totalPrice: {
    type: Number,
    required: true,
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'cancelled', 'completed'],
    default: 'pending',
  },
  paymentStatus: {
    type: String,
    enum: ['unpaid', 'paid', 'refunded'],
    default: 'unpaid',
  },
  stripeSessionId: {
    type: String,
  },
  specialRequests: {
    type: String,
    maxlength: 500,
  },
  confirmationNumber: {
    type: String,
    unique: true,
  },
}, { timestamps: true })

// Generate confirmation number before saving
bookingSchema.pre('save', function (next) {
  if (!this.confirmationNumber) {
    this.confirmationNumber = 'AUR-' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).toUpperCase().slice(2, 5)
  }
  next()
})

module.exports = mongoose.model('Booking', bookingSchema)
