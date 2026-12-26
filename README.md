# KHAAOPIYO — B2B Edible Biscuit Cup Website & Admin Dashboard

Production B2B bulk ordering storefront (`/`) and private inventory dashboard (`/admin`) for **KHAAOPIYO** (*"ghar wali chai, khane wala cup"*), built in Bhiwani for Haryana & Delhi NCR.

## Tech Stack
- **Frontend:** React 18, Vite 6, React Router v6, Tailwind CSS 3 (`@tailwindcss/forms`)
- **Backend / Data:** Firebase Auth (Email/Password) + Cloud Firestore (`products` collection)
- **Media Hosting:** Cloudinary unsigned direct uploads (images & short videos)
- **Drag & Drop:** `@dnd-kit` (mouse, mobile touch, and keyboard accessible)
- **Checkout & Leads:** Pre-filled WhatsApp Business links (`https://wa.me/...`)
- **Deployment:** Vercel (SPA rewrites via `vercel.json`)

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env.local` and fill in your 9 values:
   ```bash
   VITE_FIREBASE_API_KEY=
   VITE_FIREBASE_AUTH_DOMAIN=
   VITE_FIREBASE_PROJECT_ID=
   VITE_FIREBASE_STORAGE_BUCKET=
   VITE_FIREBASE_MESSAGING_SENDER_ID=
   VITE_FIREBASE_APP_ID=
   VITE_CLOUDINARY_CLOUD_NAME=
   VITE_CLOUDINARY_UPLOAD_PRESET=
   VITE_WHATSAPP_NUMBER=
   ```
   > **Important:** Credentials are separated strictly into environment variables (`src/config/env.js`). When deploying to Vercel, add all 9 `VITE_*` variables in **Project Settings → Environment Variables**.

3. **Run local dev server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   npm run preview
   ```

## Folder Architecture

```text
src/
├── api/                 # Scalable data access layer & normalized error handling
│   ├── authApi.js       # Firebase Auth sign-in, sign-out, session listener
│   ├── errors.js        # AppError & human-friendly error mapper
│   ├── firebaseClient.js# Safe Firebase initialization from src/config/env.js
│   ├── mediaApi.js      # Cloudinary direct uploader + progress callback
│   ├── productsApi.js   # Firestore CRUD, batch reorder, seed, preview data
│   └── whatsappApi.js   # Cart total math & itemized WhatsApp link builders
├── components/ui/       # Reusable UI primitives (BrandLogo, QuantityStepper, etc.)
├── config/env.js        # Single source of truth for Vite env variables
├── constants/catalog.js # Brand metadata, pricing rules, seed flavors, FAQs
├── features/
│   ├── admin/           # Admin login, setup, header, row, drawer, media grid
│   ├── cart/            # Slide-over bulk cart drawer
│   └── storefront/      # Hero, process strip, catalog, quick-view, sleeves, FAQ
├── hooks/               # Reusable hooks (useNativeDialog, useSortableSensors, etc.)
├── pages/               # Thin route-level pages (StorefrontPage, AdminPage)
├── store/               # Global state (CartContext w/ useReducer, Auth, Toast)
└── utils/               # Pure formatters, safe localStorage, form validators
```

## State Management & Error Handling
- **`CartContext`** uses `useReducer` with safe `localStorage` persistence (`src/utils/storage.js`) and MOQ enforcement.
- **`AuthContext`** manages Firebase session state, login validation, and auth errors.
- **`ToastContext`** renders transient success/error/info notifications globally.
- **`ErrorBoundary`** catches unexpected runtime UI errors at the root with a reload recovery screen.
- **`src/api/errors.js`** normalizes Firebase Auth, Firestore, Cloudinary, and network errors into consistent `AppError` messages.
- **`ConfirmDialog`** replaces browser `window.confirm()` with an accessible native `<dialog>`.

## Firestore Security Rules (Recommended)
```js
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /products/{productId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```
Also add your Vercel domain under **Firebase Console → Authentication → Settings → Authorized domains** so `/admin` sign-in works in production.

## Available Scripts
- `npm run dev` — Start Vite development server
- `npm run build` — Build production bundle to `dist/`
- `npm run preview` — Preview the production build locally
