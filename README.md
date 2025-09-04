# React Enterprise Starter (Beginner Friendly, No Tailwind)

A small, clean React + Vite starter with:

- React Router (public + protected routes)
- Role-based access (user/admin)
- App and Public layouts (Header, Footer, Nav, Main)
- Logout and Permissions screens
- Pure CSS (no Tailwind)

## Quick Start

```bash
# 1) Install dependencies
npm install

# 2) Run the dev server
npm run dev

# Open the URL shown by Vite (usually http://localhost:5173)
```

## Default Routes

- `/` public Home
- `/login` demo login (User or Admin)
- `/dashboard` protected
- `/admin` admin-only (shows Permission screen if not allowed)
- `/logout` clears auth
- `/permissions` shown when access is denied
- `*` NotFound

## How auth works (demo)

State is stored in `AuthContext` and persisted to `localStorage` under `demo_user`.
Use the Login page buttons to sign in as a basic `user` or an `admin`.

## Project Structure

```
src/
  components/ (Header, Footer, Nav)
  context/    (AuthContext)
  layouts/    (PublicLayout, AppLayout)
  pages/      (Home, Dashboard, Admin, Login, Logout, Permissions, NotFound)
  routes/     (ProtectedRoute)
  styles/     (pure CSS)
  App.jsx
  main.jsx
```
