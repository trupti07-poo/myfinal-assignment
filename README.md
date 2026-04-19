# 🏨 Aurum Grand — Luxury Hotel SaaS Platform

A full-stack hotel booking SaaS application built with React + Vite (frontend) and Node.js + Express + MongoDB (backend).

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB (local) or MongoDB Atlas account
- Stripe account (for payments)

---

## 📁 Project Structure

```
hotel-saas/
├── hotel-frontend/     # React + Vite frontend
└── hotel-backend/      # Node.js + Express + MongoDB backend
```

---

## ⚙️ Backend Setup

```bash
cd hotel-backend
npm install
cp .env.example .env   # Edit .env with your values
npm start              # Production
npm run dev            # Development (nodemon)
```

### Backend Environment Variables (`.env`)

| Variable | Description |
|---|---|
| `PORT` | Server port (default: 5000) |
| `MONGODB_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret key for JWT tokens |
| `STRIPE_SECRET_KEY` | Stripe secret key from dashboard |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook signing secret |
| `FRONTEND_URL` | Frontend URL for CORS & redirects |

---

## 🎨 Frontend Setup

```bash
cd hotel-frontend
npm install
cp .env.example .env   # Edit with your Stripe public key
npm run dev
```

### Frontend Environment Variables (`.env`)

| Variable | Description |
|---|---|
| `VITE_STRIPE_PUBLIC_KEY` | Stripe publishable key |
| `VITE_API_URL` | Backend API URL |

---

## 🌐 API Endpoints

### Auth
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Create new account |
| POST | `/api/auth/login` | Login & get JWT |
| GET | `/api/auth/me` | Get current user |

### Bookings
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/bookings` | Create booking |
| GET | `/api/bookings/user` | Get user's bookings |
| GET | `/api/bookings/:id` | Get booking by ID |
| PATCH | `/api/bookings/:id/cancel` | Cancel booking |

### Payments
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/payment/create-checkout-session` | Create Stripe session |
| POST | `/api/payment/webhook` | Stripe webhook handler |
| GET | `/api/payment/verify/:sessionId` | Verify payment |

---

## 💳 Stripe Integration

1. Create account at [stripe.com](https://stripe.com)
2. Get keys from Dashboard → Developers → API Keys
3. Add `STRIPE_SECRET_KEY` to backend `.env`
4. Add `VITE_STRIPE_PUBLIC_KEY` to frontend `.env`
5. For webhooks (local testing): `stripe listen --forward-to localhost:5000/api/payment/webhook`

> **Demo mode**: Use the "Demo: Skip to Confirmation" button to test the booking flow without Stripe keys.

---

## 🚢 Deployment

### Frontend → Vercel
```bash
cd hotel-frontend
npm run build
# Push to GitHub → Import in Vercel → Set env vars
```

### Backend → Render
1. Push to GitHub
2. Create new Web Service on [render.com](https://render.com)
3. Set build command: `npm install`
4. Set start command: `npm start`
5. Add all environment variables
6. Use MongoDB Atlas URI for production database

---

## 🎯 Features

- ✅ Luxury hotel marketing website
- ✅ Room browsing with filters
- ✅ Full booking flow (select → pay → confirm)
- ✅ JWT authentication (register/login)
- ✅ Stripe payment integration
- ✅ User dashboard with booking history
- ✅ Gallery with lightbox
- ✅ Special offers with live countdown
- ✅ Testimonials carousel
- ✅ Contact form with FAQ
- ✅ Fully responsive (mobile-first)
- ✅ Protected routes

---

## 🧪 Demo Credentials

After seeding or registering:
- **Email**: demo@aurumgrand.com
- **Password**: demo1234

---

## 📦 Tech Stack

**Frontend**: React 18, Vite, React Router v6, Axios, React Hot Toast, Framer Motion, Lucide React, React DatePicker, Stripe.js

**Backend**: Node.js, Express 4, MongoDB, Mongoose, JWT, bcryptjs, Stripe SDK, CORS, dotenv
