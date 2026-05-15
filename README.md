# Industrial Product Management and Quotation System

Full-stack final-year web development project built on your Mangalam HDPE industrial website design.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 18, Vite, Tailwind CSS, Framer Motion, React Router |
| Backend | Node.js, Express |
| Database | MongoDB, Mongoose |
| Auth | JWT |
| Charts | Recharts |

## Project Structure

```
mangalam-hdpe-product/
├── backend/          # REST API (MVC)
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── scripts/seed.js
│   └── server.js
├── frontend/         # React SPA
│   └── src/
│       ├── api/
│       ├── components/
│       ├── context/
│       ├── layouts/
│       └── pages/
├── index.html        # Legacy static site (reference)
├── styles.css
└── script.js
```

## Features

- **Public site:** Dynamic products, FAQ accordion, quote/contact/catalogue forms, sticky header, dark/light theme, responsive layout
- **Admin:** JWT login, dashboard analytics, product CRUD, FAQ CRUD, enquiry management with status updates
- **API:** REST endpoints with validation, file uploads (multer), protected routes

## Setup Instructions

### Prerequisites

- Node.js 18+
- MongoDB running locally or Atlas URI

### 1. Backend

```bash
cd backend
cp .env.example .env
# Edit .env with your MongoDB URI and JWT_SECRET
npm install
npm run seed
npm run dev
```

API runs at `http://localhost:5000`

Default admin (after seed):

- Email: `admin@mangalam.com`
- Password: `Admin@123` (or value in `.env`)

### 2. Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

App runs at `http://localhost:5173`

### 3. Production build

```bash
cd frontend && npm run build
cd ../backend && npm start
```

Serve `frontend/dist` via static hosting or configure reverse proxy.

## API Endpoints

| Method | Route | Auth |
|--------|-------|------|
| POST | `/api/auth/login` | Public |
| GET | `/api/auth/me` | Admin |
| GET | `/api/products` | Public |
| GET | `/api/products/:slug` | Public |
| POST | `/api/products` | Admin |
| GET | `/api/faqs` | Public |
| POST | `/api/enquiries` | Public |
| GET | `/api/dashboard/stats` | Admin |

## Deployment Notes

- Set `MONGODB_URI`, `JWT_SECRET`, `CLIENT_URL` in production
- Use Cloudinary env vars for cloud image storage (optional)
- Enable HTTPS and secure cookies in production

## Legacy Static Files

Original `index.html`, `styles.css`, and `script.js` remain in the repo root for design reference. The React app in `frontend/` is the active application.

## License

Educational / portfolio use.
