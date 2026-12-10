# linkr

## Vercel

Import the repository as one Vercel project and use the repository root as the
Root Directory. The backend reads `MY_MONGODB_URI` first and falls back to
`MONGODB_URI`, which the Vercel MongoDB Atlas integration sets by default.
Store any custom connection string in the Vercel project's environment
variables. The backend uses the `linkr_db` database and creates the expiration
index on startup.

Run `vercel dev` from the repository root to start both services. Use
`vercel dev --local` to run without signing in. The backend defaults to local
MongoDB on port 27017 when neither MongoDB environment variable is set.

The frontend serves pages and the browser's Linkr endpoints under `/api/`.
Vercel injects `LINKR_BACKEND_URL` into the frontend server at runtime. For
standalone frontend development, run `npm run dev` in `frontend/` with
`VITE_LINKR_API_URL` pointing to the separately running FastAPI app.
