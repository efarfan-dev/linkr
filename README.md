# linkr

## Vercel

Import the repository as one Vercel project and use the repository root as the
Root Directory. Set `MONGODB_URI` in the Vercel environments you deploy to, using
a MongoDB connection string reachable from Vercel. The backend uses the
`linkr_db` database and creates the expiration index on startup.

Run `vercel dev` from the repository root to start both services. Use
`vercel dev --local` to run without signing in. The backend defaults to local
MongoDB on port 27017 when `MONGODB_URI` is unset.

The frontend serves pages and the browser's Linkr endpoints under `/api/`.
Vercel injects `LINKR_BACKEND_URL` into the frontend server at runtime. For
standalone frontend development, run `npm run dev` in `frontend/` with
`VITE_LINKR_API_URL` pointing to the separately running FastAPI app.
