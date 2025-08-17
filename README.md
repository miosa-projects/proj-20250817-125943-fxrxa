# proj-20250817-125943-fxrxa

Monorepo template for Render:

- backend: Node/Express server on a Web Service
- frontend: React (Vite) built to `frontend/dist` and served by the backend

Build on Render: `npm ci && npm run build`
Start on Render: `npm start`

Local dev:

- Build frontend: `npm --prefix frontend install && npm --prefix frontend run build`
- Install backend: `npm --prefix backend install`
- Start backend: `npm run start`
