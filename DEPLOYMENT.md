# Production deployment

## Backend (Render Web Service)

Set the service root directory to `backend`, build with `npm install`, and start with `npm start`.

Set these environment variables:

```env
NODE_ENV=production
MONGODB_URI=<your MongoDB Atlas URI>
JWT_SECRET=<a unique random string of at least 32 characters>
JWT_EXPIRES_IN=7d
RESTAURANT_UPI_ID=<your UPI ID>
RESTAURANT_NAME=Vrundavan Pure Veg Family Restaurant
GST_RATE=5
CORS_ORIGIN=https://<your-frontend-domain>
REQUEST_BODY_LIMIT=1mb
```

Create the first administrator once using `POST /api/auth/register`. After the first account exists, that route requires an authenticated administrator. Production seed endpoints are deliberately disabled.

## Frontend (static site)

Set the service root directory to `frontend`, build with `npm install && npm run build`, and publish the `dist` directory. Set this build-time environment variable:

```env
VITE_API_URL=https://hotel-and-hotel-payment-system-1.onrender.com
```

After the frontend has a public URL, add that exact URL to the backend `CORS_ORIGIN` value and redeploy the backend.
