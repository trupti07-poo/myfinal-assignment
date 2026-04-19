import { differenceInDays } from 'date-fns'

export const calculateNights = (checkIn, checkOut) => {
  if (!checkIn || !checkOut) return 0
  return differenceInDays(new Date(checkOut), new Date(checkIn))
}

export const calculateTotal = (pricePerNight, nights, guests = 1) => {
  const base = pricePerNight * nights
  const guestFee = guests > 2 ? (guests - 2) * 20 * nights : 0
  const taxes = (base + guestFee) * 0.12
  return {
    base,
    guestFee,
    taxes: Math.round(taxes),
    total: Math.round(base + guestFee + taxes)
  }
}

export const ROOMS = [
  {
    id: 'r1',
    name: 'Deluxe King Room',
    description: 'Spacious room with panoramic city views, king-sized bed, and premium amenities.',
    price: 320,
    size: 45,
    capacity: 2,
    bed: 'King',
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80',
    amenities: ['City View', 'King Bed', 'Marble Bath', 'Mini Bar', 'Smart TV', 'WiFi'],
    tag: 'Most Popular',
  },
  {
    id: 'r2',
    name: 'Executive Suite',
    description: 'Elegant suite with separate living area, butler service, and exclusive lounge access.',
    price: 580,
    size: 85,
    capacity: 3,
    bed: 'King + Sofa',
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80',
    amenities: ['Suite Living Room', 'Butler Service', 'Lounge Access', 'Jacuzzi', 'Smart TV', 'WiFi'],
    tag: 'Premium',
  },
  {
    id: 'r3',
    name: 'Penthouse Suite',
    description: 'The ultimate luxury experience. Private terrace, plunge pool, and dedicated concierge.',
    price: 1200,
    size: 200,
    capacity: 4,
    bed: '2 Kings',
    image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800&q=80',
    amenities: ['Private Terrace', 'Plunge Pool', 'Concierge', 'Chef Service', 'Home Theater', 'WiFi'],
    tag: 'Ultra Luxury',
  },
  {
    id: 'r4',
    name: 'Classic Double Room',
    description: 'Thoughtfully designed room with twin beds, ideal for business travelers and friends.',
    price: 220,
    size: 38,
    capacity: 2,
    bed: '2 Doubles',
    image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&q=80',
    amenities: ['Garden View', 'Double Beds', 'Work Desk', 'Mini Bar', 'Smart TV', 'WiFi'],
    tag: 'Best Value',
  },
  {
    id: 'r5',
    name: 'Garden Pool Villa',
    description: 'Private villa with direct pool access, tropical garden views, and outdoor dining.',
    price: 890,
    size: 160,
    capacity: 4,
    bed: 'King',
    image: 'https://images.unsplash.com/photo-1602002418082-a4443e081dd1?w=800&q=80',
    amenities: ['Private Pool', 'Garden', 'Outdoor Dining', 'Kitchen', 'Butler Service', 'WiFi'],
    tag: 'Exclusive',
  },
  {
    id: 'r6',
    name: 'Junior Suite',
    description: 'Elegant junior suite with separate seating area and upgraded bathroom experience.',
    price: 420,
    size: 65,
    capacity: 2,
    bed: 'King',
    image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&q=80',
    amenities: ['Sea View', 'Seating Area', 'Rain Shower', 'Mini Bar', 'Smart TV', 'WiFi'],
    tag: null,
  },
]
