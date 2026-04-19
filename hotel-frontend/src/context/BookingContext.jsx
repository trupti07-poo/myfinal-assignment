import { createContext, useContext, useState } from 'react'

const BookingContext = createContext(null)

export function BookingProvider({ children }) {
  const [bookingData, setBookingData] = useState({
    room: null,
    checkIn: null,
    checkOut: null,
    guests: 1,
    totalPrice: 0,
    nights: 0,
  })

  const updateBooking = (data) => {
    setBookingData(prev => ({ ...prev, ...data }))
  }

  const clearBooking = () => {
    setBookingData({
      room: null,
      checkIn: null,
      checkOut: null,
      guests: 1,
      totalPrice: 0,
      nights: 0,
    })
  }

  return (
    <BookingContext.Provider value={{ bookingData, updateBooking, clearBooking }}>
      {children}
    </BookingContext.Provider>
  )
}

export function useBooking() {
  const ctx = useContext(BookingContext)
  if (!ctx) throw new Error('useBooking must be used within BookingProvider')
  return ctx
}
