# ServicingHub (`IT Servicing Hub`) — Codebase Guide & Review for AI Tools

> **Purpose:** Single-file architectural map, runtime guide, data-flow reference, and code-review summary so any AI coding assistant can immediately understand and safely modify this repository.

---

## 1. High-Level Overview

**ServicingHub** is a full-stack web application for **IT Servicing Hub** (an IT engineering, cloud/DevOps, cybersecurity, and electronics/facility maintenance business under *K Electronics*).

### Crucial Architectural Reality
The project currently runs in a **hybrid, `localStorage`-first mode**:
- **Frontend (`client/`):** React 19 Single Page Application containing both the public marketing/service/blog site and an `/admin` management portal. Most CRUD operations (authentication, 32 service definitions, admin blog management, contact messages, and editable contact details) read/write browser `localStorage` via `client/src/utils/*Store.js` and `client/src/data/servicesData.js`.
- **Backend (`server/`):** Express 4 REST API providing health check, stub auth routes, static service categories, and an **in-memory** blog API with Multer image uploads. No database is connected yet (`MONGO_URI` in `server/.env` is currently unused).

---

## 2. Tech Stack & Runtime

| Layer | Stack & Key Packages | Default Port / URL | Entry Point |
| :--- | :--- | :--- | :--- |
| **Frontend** | React `19.2.0`, `react-router-dom` `6.30.1`, `react-scripts` `5.0.1`, `react-quill-new` `3.6.0`, Bootstrap `5.3.2` + Bootstrap Icons `1.11.1` (via CDN) | `http://localhost:3000` | [client/src/index.js](client/src/index.js) |
| **Backend** | Node.js, Express `4.18.2`, `cors`, `body-parser`, `dotenv`, `jsonwebtoken`, `multer` (`bcryptjs` installed, unused) | `http://localhost:5000` (API prefix `/api`) | [server/index.js](server/index.js) |

### Running Locally
```powershell
# Terminal 1 — Backend
cd server
npm start       # or `npm run dev` with nodemon

# Terminal 2 — Frontend
cd client
npm start
```

### Environment Variables (Keys Only)
- **`server/.env`**:
  - `PORT` (default `5000`)
  - `JWT_SECRET` (fallback `"dev_secret"` in `server/middleware/auth.js`)
  - `API_PREFIX` (default `"/api"`)
  - `MONGO_URI` (present for future DB integration; currently unused)
- **`client/.env`**:
  - `REACT_APP_API_BASE` (default `"http://localhost:5000/api"`)
  - `REACT_APP_PHONE_NUMBER`
  - `REACT_APP_WHATSAPP_NUMBER`
  - `REACT_APP_EMAIL`
  - `REACT_APP_ADDRESS`
  - *(Optional, referenced in `client/src/utils/cloudinary.js`)*: `REACT_APP_CLOUDINARY_CLOUD_NAME`, `REACT_APP_CLOUDINARY_UPLOAD_PRESET`

---

## 3. Repository Structure

```text
servicinghub/
├── server/
│   ├── index.js                  # Express app setup, CORS, /uploads static, route mounting
│   ├── middleware/auth.js        # Bearer JWT verification middleware (req.userId)
│   └── routes/
│       ├── auth.js               # POST /register, POST /login (plain-text stubs)
│       ├── blog.js               # GET /, GET /:id, POST / (JWT + Multer -> uploads/blogs)
│       └── services.js           # GET / (static 4-item category array)
│
└── client/
    ├── public/index.html         # HTML shell + CDN Bootstrap 5.3.2, Icons, Google Fonts
    └── src/
        ├── App.js                # Root router, theme state (light/dark), PublicLayout vs /admin
        ├── api/client.js         # fetch wrapper (get, post, put, del) attaching Bearer token
        ├── context/AuthContext.js# Auth state backed by localStorage ('user', 'users')
        ├── data/servicesData.js  # 32 DEFAULT_SERVICES + get/save/resetServiceData helpers
        ├── assets/css/
        │   ├── main.css          # Global light/dark theme tokens & public site styles
        │   └── admin.css         # Admin portal layout, sidebar, table, card styles
        ├── components/
        │   ├── Navbar.js         # Top nav, theme toggle, user pill + logout
        │   ├── Footer.js         # Reads contactStore; quick links & social links
        │   ├── WhatsAppButton.js # Floating WhatsApp button (reads env var)
        │   └── ProtectedRoute.js # UNUSED route guard component
        ├── admin/
        │   ├── AdminLayout.js    # Auth guard (redirects to /login if !user) + shell
        │   ├── AdminSidebar.js   # Navigation + 3s polling badge for unread messages
        │   ├── AdminDashboard.js # Summary metrics + recent messages/blogs tables
        │   ├── AdminBlogs.js     # Full CRUD modal UI over blogStore + cloudinary.js
        │   ├── AdminServices.js  # Search/filter/edit 32 services via servicesData.js
        │   ├── AdminMessages.js  # Search/filter/view/mark-read/delete + mailto/wa.me reply
        │   └── AdminContact.js   # Edit/reset contact details + Google Maps live preview
        ├── pages/
        │   ├── Home.js           # Hero terminal mockup, live project screenshot carousel
        │   ├── About.js          # Mission & company overview
        │   ├── Services.js       # Categorized catalog of 32 services linking to /services/:slug
        │   ├── ServiceDetail.js  # Dynamic service page by :slug + bottom Connect CTA
        │   ├── Blog.js           # Search/category filter, featured post, backend->local fallback
        │   ├── BlogPost.js       # Article detail by :id, backend->local fallback
        │   ├── CreatePost.js     # ReactQuill editor submitting FormData to POST /api/blog
        │   ├── Contact.js        # Contact cards, map iframe, form saving to messageStore
        │   ├── Login.js          # Local auth -> /api/auth/login -> unconditional fallback
        │   ├── Register.js       # Registers into localStorage['users'] via AuthContext
        │   ├── ForgotPassword.js # UI-only password reset mock
        │   ├── BlogDetails.js    # UNUSED legacy blog detail component
        │   └── Services/         # UNUSED legacy per-service pages (34 files)
        └── utils/
            ├── blogStore.js      # localStorage['admin_blogs'] + 4 seeded articles
            ├── messageStore.js   # localStorage['admin_messages'] + 3 seeded inquiries
            ├── contactStore.js   # localStorage['admin_contact_details'] + env defaults
            └── cloudinary.js     # Unsigned Cloudinary upload with Base64 FileReader fallback
```

---

## 4. Routing & API Surface

### Frontend Routes ([client/src/App.js](client/src/App.js))
- **Public (`PublicLayout` with `Navbar`, `Footer`, `WhatsAppButton`):**
  - `/` -> `Home`
  - `/about` -> `About`
  - `/services`, `/Services`, `/services.js` -> `Services`
  - `/services/:slug` -> `ServiceDetail`
  - `/contact` -> `Contact`
  - `/blog` -> `Blog`
  - `/blog/:id` -> `BlogPost`
  - `/create-post` -> `CreatePost`
  - `/login`, `/register`, `/forgot-password` -> Auth pages
- **Admin (`AdminLayout` guards all children via `useAuth().user`):**
  - `/admin` -> `AdminDashboard`
  - `/admin/messages` -> `AdminMessages`
  - `/admin/blogs` -> `AdminBlogs`
  - `/admin/services` -> `AdminServices`
  - `/admin/contact` -> `AdminContact`

### Backend Endpoints ([server/index.js](server/index.js))
- `GET /` -> `{ ok: true }`
- `GET /uploads/*` -> Static files from `server/uploads`
- `POST /api/auth/register` -> Returns plain text `"Register API OK"`
- `POST /api/auth/login` -> Returns plain text `"Login API OK"`
- `GET /api/services` -> Returns `{ services: [4 static category objects] }`
- `GET /api/blog` -> Returns `{ posts }` (in-memory array, empty on boot)
- `GET /api/blog/:id` -> Returns `{ post }` or `404 { error: "not_found" }`
- `POST /api/blog` -> Requires `Authorization: Bearer <jwt>`, accepts `multipart/form-data` (`image`, `title`, `author`, `content`, `category`), saves file under `uploads/blogs/`

---

## 5. Data Persistence & `localStorage` Keys

| `localStorage` Key | Owner Module | Contents & Behavior |
| :--- | :--- | :--- |
| `user` | `AuthContext.js` | Currently logged-in user object (`{ username, email, ... }`). Presence unlocks `/admin`. |
| `users` | `AuthContext.js` | Array of registered users including **plaintext passwords**. |
| `token` | `api/client.js`, `Login.js` | JWT string attached as `Authorization: Bearer <token>` on API calls (not issued by current backend). |
| `theme` | `App.js` | `'light'` or `'dark'`; synced to `<html data-bs-theme="...">`. |
| `admin_blogs` | `blogStore.js` | Seeded with 4 default posts (`INITIAL_BLOGS`). Used by `AdminBlogs` and as fallback in `Blog`/`BlogPost`. |
| `admin_services` | `servicesData.js` | Sparse or full override map of the 32 service definitions when edited in `AdminServices`. |
| `admin_messages` | `messageStore.js` | Seeded with 3 sample inquiries (`INITIAL_MESSAGES`). Written by `Contact.js`, managed in `AdminMessages.js`. |
| `admin_contact_details` | `contactStore.js` | Overrides `address`, `phone`, `whatsappNumber`, `email`, `mapEmbedUrl`. |
| `ITServicingHub_posts_v1` | `BlogDetails.js` | Legacy unused key. |

---

## 6. Code Review Findings (Bugs, Gaps & Tech Debt)

### Security & Authentication
1. **Unconditional Admin Auth Bypass ([client/src/pages/Login.js](client/src/pages/Login.js#L40-L42)):** If `AuthContext.login()` returns `false` and the backend request fails or returns non-JSON, `Login.js` still calls `setUser(...)` and redirects to `/admin`. Anyone can log into `/admin` with arbitrary credentials.
2. **Client-Side Plaintext Passwords ([client/src/context/AuthContext.js](client/src/context/AuthContext.js#L37-L44)):** `register()` and `login()` store and compare raw passwords in `localStorage['users']`.
3. **Broken Backend Auth / `CreatePost` Integration ([server/routes/auth.js](server/routes/auth.js), [client/src/pages/CreatePost.js](client/src/pages/CreatePost.js)):** `server/routes/auth.js` returns plain text `"Login API OK"` instead of JSON `{ token }`. Because `localStorage['token']` is never populated, `POST /api/blog` from `CreatePost.js` is rejected with `401 { error: "no_token" }` by `server/middleware/auth.js`.
4. **Weak JWT Middleware Defaults ([server/middleware/auth.js](server/middleware/auth.js#L3-L8)):** Falls back to hardcoded `"dev_secret"` if `JWT_SECRET` is unset, and `auth.split(" ")[1]` does not validate the `"Bearer "` prefix.

### Data Sync & Functional Bugs
5. **Stale Service Data After Admin Edits ([client/src/pages/ServiceDetail.js](client/src/pages/ServiceDetail.js#L3-L7), [client/src/data/servicesData.js](client/src/data/servicesData.js#L1698)):** `servicesData.js` exports `export const servicesData = getServicesData()` once at module load, and `ServiceDetail.js` reads that static snapshot instead of calling `getServicesData()`. Edits made in `AdminServices.js` do not appear on `/services/:slug` until a full browser reload.
6. **Split-Brain Blog Storage ([client/src/pages/Blog.js](client/src/pages/Blog.js), [client/src/admin/AdminBlogs.js](client/src/admin/AdminBlogs.js), [client/src/pages/CreatePost.js](client/src/pages/CreatePost.js)):** `AdminBlogs` writes to `localStorage['admin_blogs']`, whereas `CreatePost` posts to `POST /api/blog` (in-memory `let posts = []`, lost on server restart). Moreover, `Blog.js` skips `localStorage` completely if the backend returns at least 1 post, hiding admin-created local posts.
7. **Inconsistent Contact Source of Truth:** `Contact.js` and `Footer.js` read `contactStore.js` (`localStorage` + env), whereas `WhatsAppButton.js` and `ServiceDetail.js` read `process.env.REACT_APP_*` directly, and `Services.js` hardcodes `https://wa.me/919404360234`. Updating contact info in `AdminContact.js` does not update those 3 places.
8. **Category Mismatch in `CreatePost.js`:** Fetches categories from `GET /api/services` (`DevOps`, `Cloud Services`, `Web Development`, `Security`), which differ from `Blog.js` filter categories (`DevOps & Automation`, `IT Security`, `Software & Web Development`, etc.).
9. **Relative Image Paths from Backend Uploads:** `server/routes/blog.js` stores `image: "/uploads/blogs/..."`, which resolves against `localhost:3000` on the frontend unless prefixed with the backend origin (`http://localhost:5000`).

### Cleanup & Maintainability
10. **Unused Legacy Code:**
    - `client/src/pages/Services/*` (34 files) — superseded by `/services/:slug` -> `ServiceDetail.js`.
    - `client/src/pages/BlogDetails.js` — superseded by `BlogPost.js`.
    - `client/src/components/ProtectedRoute.js` — superseded by `AdminLayout.js` inline check.
11. **Duplicate Assets in [client/public/index.html](client/public/index.html#L27-L49):** Bootstrap 5.3.2 CSS and JS CDN tags are included twice, and `%PUBLIC_URL%/assets/css/main.css` is linked even though CSS lives in `src/assets/css/main.css`.
12. **Placeholder UI Features:** `Blog.js` newsletter form has no submit handler; `ForgotPassword.js` only toggles local `sent` state; `Navbar.js` shows no link to `/admin` when logged in.
13. **Default Test Unupdated ([client/src/App.test.js](client/src/App.test.js)):** Still tests for `"learn react"` from Create React App scaffolding.

---

## 7. Quick-Reference Recipes for AI Assistants

- **To add or edit a service:** Update `DEFAULT_SERVICES` in [client/src/data/servicesData.js](client/src/data/servicesData.js) AND add its card/slug to the matching category array in [client/src/pages/Services.js](client/src/pages/Services.js).
- **To replace `localStorage` with real backend persistence:**
  1. Add a DB layer (e.g. Mongoose using `MONGO_URI` in `server/.env`).
  2. Implement password hashing (`bcryptjs`, already in `server/package.json`) and JWT signing (`jsonwebtoken`) in `server/routes/auth.js`.
  3. Add endpoints for `/api/contact` (messages + site contact settings) and `/api/services` CRUD, plus `PUT`/`DELETE` in `server/routes/blog.js`.
  4. Point `Admin*` components, `Contact.js`, and `AuthContext.js` to `apiClient` (`client/src/api/client.js`), and remove the test fallback in `Login.js`.
- **To fix live admin updates on `ServiceDetail`:** Replace `servicesData[slug]` with `getServicesData()[slug]` inside `ServiceDetail.js`.
