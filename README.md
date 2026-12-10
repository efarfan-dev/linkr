<p align="center">
  <img src="frontend/public/favicon.svg" width="64" height="64" alt="">
</p>

<h1 align="center">Linkr</h1>

<p align="center">
  <strong>Turn a short message into an expiring link.</strong>
</p>

<p align="center">
  <a href="frontend/package.json"><img alt="TanStack Start" src="https://img.shields.io/badge/TanStack%20Start-4445A6?style=for-the-badge"></a>
  <a href="frontend/package.json"><img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-4157AA?style=for-the-badge&amp;logo=typescript&amp;logoColor=white"></a>
  <a href="backend/requirements.txt"><img alt="FastAPI" src="https://img.shields.io/badge/FastAPI-5D45AF?style=for-the-badge&amp;logo=fastapi&amp;logoColor=white"></a>
  <a href="backend/db.py"><img alt="MongoDB" src="https://img.shields.io/badge/MongoDB-6B419F?style=for-the-badge&amp;logo=mongodb&amp;logoColor=white"></a>
  <a href="vercel.json"><img alt="Vercel Services" src="https://img.shields.io/badge/Vercel%20Services-4C327D?style=for-the-badge&amp;logo=vercel&amp;logoColor=white"></a>
</p>

<p align="center">
  <a href="#how-it-works">✨ How it works</a> ·
  <a href="#architecture">🧩 Architecture</a> ·
  <a href="#run-locally">⚡ Run locally</a> ·
  <a href="#deploy">🚀 Deploy</a>
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/readme/linkr-dark.jpg">
    <source media="(prefers-color-scheme: light)" srcset="docs/readme/linkr-light.jpg">
    <img src="docs/readme/linkr-light.jpg" width="820" alt="Linkr’s compose screen with a sample note and the one-hour expiration selected">
  </picture>
</p>

<a name="how-it-works"></a>

## ✨ How it works

| Step | What you can try |
| --- | --- |
| 📝 **Compose** | Write a note of up to 2,000 characters in `/app`. |
| ⏳ **Set an expiry** | Pick **Instant**, **10 seconds**, **1 hour**, **24 hours**, or **7 days**. Instant mode requests deletion after the message is shown. Timed links use MongoDB’s TTL cleanup. |
| 🔗 **Share** | Copy the generated URL and open it in a separate browser to see the recipient view. Your most recent link’s metadata stays in your browser’s local storage. |

> [!NOTE]
> Linkr is a portfolio prototype. Use sample messages for demos. The current backend stores message text in MongoDB, and passphrase protection is still under development.

<a name="architecture"></a>

## 🧩 Architecture

```mermaid
flowchart LR
    Browser["Browser"]
    Frontend["TanStack Start"]
    Backend["FastAPI"]
    Database["MongoDB"]
    Browser -->|"Same-origin /api"| Frontend
    Frontend -->|"LINKR_BACKEND_URL"| Backend
    Backend -->|"Messages + TTL index"| Database
    classDef linkr fill:#34276b,stroke:#8d78ed,color:#faf7ff
    class Browser,Frontend,Backend,Database linkr
```

The [frontend](frontend/src) uses React and Tailwind CSS for the compose and recipient views. Its server forwards Linkr API requests to the internal [FastAPI backend](backend/app.py). [Vercel Services](vercel.json) deploys both services together behind one public domain.

<a name="run-locally"></a>

## ⚡ Run locally

Use Node.js 22.12+ and Python 3.12+. Start MongoDB on port 27017 or supply `MY_MONGODB_URI` in your shell for a development database.

```bash
git clone https://github.com/efarfan-dev/linkr.git
cd linkr
npx vercel@latest dev --local
```

Open [localhost:3000/app](http://localhost:3000/app) to create a sample link. Run `npm --prefix frontend test` for the frontend test suite.

<details>
<summary>Run the frontend separately</summary>

From the repository root, start FastAPI in one terminal.

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python -m uvicorn app:app --reload
```

In another terminal, start Vite from the repository root.

```bash
cd frontend
npm install
VITE_LINKR_API_URL=http://127.0.0.1:8000 npm run dev
```

</details>

<a name="deploy"></a>

## 🚀 Deploy to Vercel

1. Import the repository as one Vercel project and use the **repository root** as the Root Directory.
2. Connect MongoDB Atlas or add a custom connection string as `MY_MONGODB_URI` in the project’s environment variables. The backend uses that variable first and falls back to the integration’s `MONGODB_URI`.
3. Deploy. The backend uses the `linkr_db` database and creates the expiration index on startup. Vercel supplies `LINKR_BACKEND_URL` to the frontend automatically.

See the [Vercel Services documentation](https://vercel.com/docs/services) and [MongoDB Atlas integration](https://vercel.com/marketplace/mongodbatlas/atlas) for project setup.
