# gondal-shajra

Gondal Jutt Family Shajra (گوندل جٹ خاندان شجرہ نسب) monorepo with a Node/Express API and React frontend.

## What is included

- **Urdu-first RTL web UI** for family viewing and admin data entry.
- **Role-ready backend** (`super_admin`, `admin`) with JWT auth.
- **Family access code** flow for view-only users.
- **Dynamic tree endpoint** for multiple root ancestors.
- **PDF export** endpoint for individual person reports in Urdu.

## Structure

```text
backend/
frontend/
```

## Backend quick start

1. Copy env file.
   - `cp .env.example .env`
2. Install dependencies.
   - `npm install`
3. Start server.
   - `npm run dev`

### Backend API highlights

- `POST /api/auth/login`
- `POST /api/auth/verify-family-code`
- `POST /api/auth/admins` (super admin only)
- `PATCH /api/auth/admins/:id/disable` (super admin only)
- `GET /api/person`
- `GET /api/person/tree`
- `GET /api/person/:id`
- `GET /api/person/:id/export-pdf`
- `POST /api/person` (admin token)
- `PATCH /api/person/:id` (admin token)

## Frontend quick start

1. Install dependencies.
   - `npm install`
2. (Optional) configure API URL:
   - create `.env` with `VITE_API_URL=http://localhost:5000/api`
3. Start frontend:
   - `npm run dev`

## Free deployment recommendation

- **Frontend**: Vercel
- **Backend**: Render
- **Database**: MongoDB Atlas

This matches a free-tier setup suitable for a private family shajra app.
