# Dripzy Backend

Backend service for **Dripzy**, a clothing eCommerce application.
Handles authentication, products, carts, orders, and user data.

---

## Tech Stack

* **Node.js**
* **Express.js**
* **MongoDB + Mongoose**
* **JWT Authentication**
* **Cloudinary** (image uploads)
* **Dotenv** (environment config)

---

## Setup

```bash
git clone <repo-url>
cd dripzy-backend
npm install
```

Create `.env` file:

```
PORT=5000
MONGO_URI=your_mongodb_url
JWT_SECRET=your_secret
CLOUDINARY_CLOUD=your_cloud
CLOUDINARY_KEY=your_key
CLOUDINARY_SECRET=your_secret
```

Run server:

```bash
npm run dev
```

---

## Scripts

```
npm run dev      # development
npm start        # production
```

---

## API Modules

* Auth (login / register)
* Users
* Products
* Cart
* Orders
* Uploads

---

## Folder Structure

```
src/
  controllers/
  models/
  routes/
  middleware/
  utils/
  config/
server.js
```

---

## Notes

* All protected routes require JWT token
* Images are stored on Cloudinary
* MongoDB used as primary database

---

## Status

Active development
