# Neuro Vihar 360 Backend (Node + Express + MongoDB + Cloudinary)

## Flow (as you asked)
**Route → Controller → Model → MongoDB**

## Setup
1) Copy `.env.example` to `.env` and fill values
2) Install
```bash
npm install
```
3) Run
```bash
npm run dev
```

## Main Endpoints
### Auth (MVP)
- POST `/api/auth/register` (create first admin)
- POST `/api/auth/login`
- GET  `/api/auth/me` (Bearer token)

### Enquiries
- POST `/api/enquiries` (public)
- GET `/api/enquiries` (admin)

### Upload (Cloudinary)
- POST `/api/upload/single` (admin, multipart/form-data, field: `file`)
  - body: `folder`, `resource_type` (auto/image/video)

### Visitors tracking
- POST `/api/track/visit` (public)
  - body: `{ visitorId, path, referrer, screen, language }`

### Dashboard
- GET `/api/dashboard/summary` (admin)

## Notes
- OTP endpoints are MVP: returns OTP in response. Replace with WhatsApp/SMS later.
