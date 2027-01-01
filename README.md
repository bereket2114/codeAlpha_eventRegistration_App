# LocalEvents — Full-Stack Event Discovery & Ticketing Platform

Full-stack event discovery, Chapa ticket checkout, and organizer management platform built with Node.js, Express, EJS, MongoDB, Passport.js, and Cloudinary—connecting attendees with local experiences while managing real-time seat capacity and cancellations.

**[Live Demo](https://localevents-pi.vercel.app/)**

![LocalEvents Discovery Feed and Event Checkout Cover](./public/assets/README_coverImage.jpeg)

---

## Overview

LocalEvents is a server-rendered MVC web application designed to manage the end-to-end event lifecycle. Attendees browse upcoming local events, filter by keyword, location, and availability, reserve seats with **Chapa (ETB)** checkout, and manage or cancel their bookings from a personal **My Events** dashboard. Organizers use a dedicated portal to publish events with cloud-hosted cover photography, monitor live seat counts, and inspect attendee registration lists.

---

## Key Features

### Attendee Experience
* **Event Discovery & Live Filtering:** Browse upcoming events with date badges, venues, and live seat counts, and narrow listings using real-time keyword search, location filters, and availability filters (`public/feed-filters.js`).
* **Event Details & Chapa Checkout (`detail.ejs`):** View event schedules, venue details, remaining capacity, and ticket pricing in `ETB`, then submit contact details to pay via **Chapa** (`middleware/chapaHeader.js`) and land on a confirmation view (`success.ejs`).
* **Personal Event Calendar (`myEvent.ejs`):** Signed-in users review all upcoming registrations under **My Events** and cancel spots they no longer need—automatically restoring the event's available capacity.
* **Session Authentication & Feedback:** Account registration and login powered by Passport Local, `bcrypt` password hashing, MongoDB-backed sessions (`connect-mongo`), password visibility toggles, and user-facing flash status notifications.

### Organizer Portal
* **Event Publishing & Media Uploads (`organizerDashboard.ejs`):** Create and publish events with title, description, schedule, venue, ticket price, capacity, and cover imagery uploaded via **Multer** and hosted on **Cloudinary**.
* **Registration Management (`registrationList.ejs`):** Track attendee sign-ups per event and monitor remaining availability in real time.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Backend** | Node.js, Express.js (MVC Architecture) |
| **Frontend / Views** | EJS Templates, Vanilla JavaScript, Custom CSS (`style.css`, `auth.css`) |
| **Database** | MongoDB, Mongoose |
| **Authentication & Sessions** | Passport.js (`passport-local`), `bcrypt`, `express-session`, `connect-mongo` |
| **Payments** | Chapa Payment API (`ETB`) |
| **Media Uploads** | Multer, Cloudinary |
| **Deployment** | Vercel (`vercel.json`) |

---

## Project Structure

```text
codeAlpha_eventRegistration_App/
├── assets/                   # README cover banner & documentation media
├── config/
│   ├── DB_Connection.js      # MongoDB connection setup
│   └── passportConfig.js     # Passport Local authentication strategy
├── controller/
│   ├── eventController.js    # Event feed, details, registration & cancellation logic
│   ├── organizerController.js# Organizer dashboard & registration management
│   └── userController.js     # Account registration, login & logout handlers
├── middleware/
│   ├── chapaHeader.js        # Chapa API authorization headers
│   ├── cloudinary.js         # Cloudinary storage configuration
│   ├── ensureAuth.js         # Route-protection middleware
│   └── multer.js             # Multipart file upload handling
├── model/
│   ├── eventSchema.js        # Event details, capacity, pricing & media schema
│   ├── organizerSchema.js    # Organizer account & management schema
│   └── userModel.js          # Attendee user credentials & profile schema
├── public/
│   ├── auth.css              # Login & registration styles
│   ├── feed-filters.js       # Client-side search, location & availability filtering
│   ├── password-visibility.js# Password field show/hide toggle
│   └── style.css             # Main application design system
├── route/
│   ├── organizerRoute.js     # Organizer dashboard & event creation routes
│   ├── registrationRoute.js  # Event feed, details, registration & history routes
│   └── userRoutes.js         # User authentication routes
├── views/
│   ├── feedPage.ejs          # Public homepage & filterable event feed
│   ├── detail.ejs            # Event detail view & Chapa checkout sidebar
│   ├── success.ejs           # Payment & registration confirmation page
│   ├── myEvent.ejs           # Attendee registration history & cancellation view
│   ├── organizerDashboard.ejs# Organizer event management dashboard
│   ├── registrationList.ejs  # Event attendee registration list
│   ├── login.ejs             # User sign-in view
│   └── register.ejs          # User sign-up view
├── server.js                 # Express application entry point
├── vercel.json               # Vercel serverless deployment configuration
└── package.json
```

---

## Application Routes

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/` | Display the filterable event discovery feed |
| `GET` | `/detail/:id` | View event details, seat availability, and Chapa checkout form |
| `POST` | `/detail/register` | Submit an event registration and initiate ticket checkout |
| `GET` | `/events/history` | View the signed-in user's registered events (**My Events**) |
| `DELETE` | `/register/cancel/:id` | Cancel a registration and restore event seat capacity |
| `*` | `/admin/*` | Organizer dashboard, event creation, and attendee registration lists |
| `*` | `/register/*` | Attendee registration, login, and sign-out routes |

---

## Local Development Setup

### Prerequisites
* **Node.js** (v18+ LTS recommended) and `npm`
* **MongoDB** (local instance or MongoDB Atlas)
* **Cloudinary** account credentials (for event cover uploads)
* **Chapa** API secret key (for ticket payment checkout)

### 1. Clone the Repository

```bash
git clone [https://github.com/bereket2114/codeAlpha_eventRegistration_App.git](https://github.com/bereket2114/codeAlpha_eventRegistration_App.git)
cd codeAlpha_eventRegistration_App
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create `config/.env` (never commit real secrets to Git; verify exact Chapa and Cloudinary key names against `middleware/chapaHeader.js`, `middleware/cloudinary.js`, and `server.js`):

```env
PORT=3000
DB_String=mongodb://127.0.0.1:27017/event_registration
SESSION_SECRET=replace_with_a_long_random_secret

CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

CHAPA_SECRET_KEY=your_chapa_secret_key
```

> Ensure `server.js` reads `SESSION_SECRET` from environment variables rather than a hard-coded fallback before deploying to production.

### 4. Start the Server

```bash
npm start
```

Open `http://localhost:3000` in your browser.

---

## Deployment

Configured for deployment on **Vercel** via `vercel.json`. Configure your production `DB_String`, `SESSION_SECRET`, Cloudinary credentials, and Chapa secret key inside Vercel's Environment Variables panel before deploying.

---

## Author

**Bereket Woldemariyam** — [@bereket2114](https://github.com/bereket2114)