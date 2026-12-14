# Wanderlust — Full-Stack Vacation Rental & Listing Platform

A full-stack MVC web application for discovering, searching, filtering, creating, and reviewing vacation rental and travel listings, built with Node.js, Express.js, MongoDB Atlas, and EJS.

**Live Application:** [https://wanderlust-taub.onrender.com](https://wanderlust-taub.onrender.com)

---

## Key Features

- **Listings CRUD & Search:** Create, view, edit, and delete property listings, filter by category, and search destinations by location, country, or title.
- **Authentication & Authorization:** Session-based signup, login, and logout powered by `Passport.js` (`passport-local`, `passport-local-mongoose`), `express-session`, and `connect-mongo` backed by MongoDB Atlas.
- **Route Protection Middleware:** Ownership and authentication checks (`isLoggedIn`, `isOwner`, `isReviewAuthor`, `saveRedirectUrl`) across listing and review routes.
- **Reviews & Ratings:** Authenticated users can post and delete star ratings and reviews on property listings.
- **Server-Side Validation & Error Handling:** Request payload validation using `Joi` schemas (`listingSchema`, `reviewSchema`), custom `ExpressError` wrapper, `wrapAsync` error handling, and `connect-flash` notifications.
- **Cloud Media & Maps:** Image uploads handled via `Multer` and `Cloudinary` (`multer-storage-cloudinary`), with geocoding and interactive map rendering powered by `@mapbox/mapbox-sdk`.

---

## Tech Stack

- **Backend:** Node.js, Express.js (`v5`), MVC Architecture
- **Database & Sessions:** MongoDB Atlas, Mongoose, `connect-mongo`
- **Authentication & Validation:** Passport.js, `express-session`, Joi
- **Templating & UI:** EJS, `ejs-mate`, Bootstrap 5, CSS3
- **Media & Location Services:** Cloudinary, Multer, Mapbox SDK

---

## Project Structure

```text
├── app.js                 # Express app setup, session store, Passport config, and route mounting
├── cloudConfig.js         # Cloudinary storage configuration for Multer uploads
├── middleware.js          # Auth, ownership, and Joi validation middlewares
├── schema.js              # Joi validation schemas for listings and reviews
├── controllers/           # MVC route handlers (listings, reviews, users)
├── models/                # Mongoose schemas (Listing, Review, User)
├── routes/                # Modular Express routers (/listings, /listings/:id/reviews, /)
├── utils/                 # ExpressError and wrapAsync error-handling helpers
├── views/                 # EJS layouts, partials, listing views, and auth forms
└── public/                # Static CSS and client-side assets
```

---

## Local Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/dileep7710/wanderlust.git
   cd wanderlust
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables in a `.env` file:
   ```env
   ATLASDB_URL=<your_mongodb_atlas_connection_string>
   SECRET=<your_session_secret>
   CLOUD_NAME=<your_cloudinary_cloud_name>
   CLOUD_API_KEY=<your_cloudinary_api_key>
   CLOUD_API_SECRET=<your_cloudinary_api_secret>
   MAP_TOKEN=<your_mapbox_access_token>
   ```

4. Start the server:
   ```bash
   npm start
   ```
   The app runs on `http://localhost:8080`.
