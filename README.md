# 🌿 Vrundavan Pure Veg Family Restaurant

> **"Pure Taste, Pure Tradition, Pure Happiness"**

A full-stack MERN restaurant management system with a premium customer website and a feature-rich admin panel.

---

## 🚀 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18 + Vite + Tailwind CSS |
| Animations | Framer Motion |
| Backend | Node.js + Express.js |
| Database | MongoDB Atlas |
| Auth | JWT + bcrypt |
| QR Code | qrcode (server) + qrcode.react (client) |
| PDF | pdfkit |
| Charts | Recharts |

---

## 📁 Project Structure

```
hotel/
├── backend/          # Express API
│   ├── src/
│   │   ├── config/   # Database config
│   │   ├── middleware/ # JWT auth
│   │   ├── models/   # Mongoose schemas
│   │   ├── routes/   # API endpoints
│   │   └── utils/    # QR & PDF generators
│   └── server.js
└── frontend/         # React + Vite
    └── src/
        ├── pages/
        │   ├── customer/ # Home, Menu, About, Gallery, Contact
        │   └── admin/    # Dashboard, Billing, Tables, Orders, Reports
        └── components/
```

---

## ⚙️ Setup Instructions

### 1. Configure MongoDB Atlas

Edit `backend/.env`:

```env
MONGODB_URI=mongodb+srv://<your-user>:<your-password>@cluster0.xxxxx.mongodb.net/vrundavan_restaurant?retryWrites=true&w=majority
JWT_SECRET=your_secret_key_here
RESTAURANT_UPI_ID=yourname@upi
```

### 2. Start Backend

```bash
cd backend
npm run dev
```

Backend runs on: **http://localhost:5000**

### 3. Seed Admin User

```bash
curl -X POST http://localhost:5000/api/auth/seed
```

Or visit: **http://localhost:5000/api/auth/seed** in browser with POST request.

**Default credentials:**
- Email: `admin@vrundavan.com`
- Password: `admin123`

### 4. Seed Menu Items (optional)

Login as admin, go to **Menu Items** → click **🌱 Seed Menu**

### 5. Start Frontend

```bash
cd frontend
npm run dev
```

Frontend runs on: **http://localhost:5173**

---

## 🌐 Pages

### Customer Website
| Page | URL |
|---|---|
| Home | `http://localhost:5173/` |
| Menu | `http://localhost:5173/menu` |
| About | `http://localhost:5173/about` |
| Gallery | `http://localhost:5173/gallery` |
| Contact | `http://localhost:5173/contact` |

### Admin Panel
| Page | URL |
|---|---|
| Login | `http://localhost:5173/admin/login` |
| Dashboard | `http://localhost:5173/admin/dashboard` |
| Billing | `http://localhost:5173/admin/billing` |
| Tables | `http://localhost:5173/admin/tables` |
| Orders | `http://localhost:5173/admin/orders` |
| Menu | `http://localhost:5173/admin/menu` |
| Reports | `http://localhost:5173/admin/reports` |

---

## 💳 UPI Payment Flow

1. Create a bill → QR code auto-generated
2. Customer scans QR with PhonePe / Google Pay / Paytm
3. Amount pre-filled from bill total
4. Admin marks payment as **Paid** with optional Transaction ID
5. Table status automatically updates to **Available**

---

## 📊 Features

- ✅ Animated homepage with parallax hero
- ✅ Searchable menu with 7 category filters
- ✅ Color-coded table management grid
- ✅ Kitchen order status tracking
- ✅ Billing with GST (5%) auto-calculation
- ✅ UPI QR code generation
- ✅ PDF invoice download
- ✅ Daily/Weekly/Monthly reports
- ✅ CSV export
- ✅ JWT authentication
- ✅ Responsive (mobile-first)
- ✅ Framer Motion animations throughout

---

## 🎨 Color Palette

| Color | Hex |
|---|---|
| Dark Green (Primary) | `#1a4a2e` |
| Gold | `#d4a017` |
| Cream | `#fdf6ec` |
