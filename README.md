## Job Apps Tracker (WIP)

A full‑stack JavaScript project to track job applications. The frontend is built with React + Vite + Tailwind; the backend is an Express API with MongoDB (via Mongoose). During development, a mock API can be served with `json-server`.

### Tech Stack

- **Frontend**: React 19, Vite, Tailwind CSS, Axios
- **Backend**: Node.js, Express 5, Mongoose 8, Morgan
- **Mock API**: json-server (optional, for local dev)
- **Build/Deploy**: Client build copied into server `dist/` for static hosting

### Project Structure

```markdown
client/               # React app (Vite)
  src/
    components/       # UI components (Badge, Button, Card, etc.)
    features/         # Dashboard, AppForm, SearchFilterBar, etc.
    services/         # appsService.js (API layer - currently points to mock)
    validators/       # appFormValidator.js
  db.json             # json-server mock data
server/               # Express API
  index.js            # API entry
  services/           # appsService.js (data access)
  model/              # Mongo/Mongoose models (WIP)
  utils/              # async handler, etc.
mpv.md                # Notes (misc)
```

### Current Status

- ✅ Basic React UI scaffolding (Dashboard, forms, table components)
- ✅ Mock API option via `json-server` using `client/db.json`
- ✅ Express server with logging, static serving, and basic routes wiring
- ⚠️ Client `appsService` uses `baseUrl = "/apps"` and stubbed methods (WIP)
- ⚠️ Server exposes `/api/apps` and `/api/apps/search` but data layer is WIP
- ⚠️ Mongo model/schema integration pending

### Getting Started

#### 1) Prerequisites
- Node.js 18+ and npm

#### 2) Install dependencies
```bash
# in project root:
cd client && npm install
cd ../server && npm install
```

#### 3a) Run with Mock API (recommended while backend is WIP)
In one terminal (mock API):
```bash
cd client
npm run server   # starts json-server on http://localhost:3001
```

In another terminal (frontend):
```bash
cd client
npm run dev      # starts Vite dev server (port shown in terminal)
```

Notes:
- The client `appsService.js` points to `"/apps"` and assumes the mock server is proxied or reachable. If needed, change `baseUrl` to `http://localhost:3001/apps` during development.

#### 3b) Run the Express Server (WIP backend)
Create `server/.env`:
```bash
PORT=3000
MONGODB_URI=mongodb://localhost:27017/jobapps    # adjust as needed
```

Start the server:
```bash
cd server
npm run dev      # http://localhost:3000
```

Serve the built client from the server (optional):
```bash
# from server/
npm run build:ui  # builds client and copies dist/ into server/dist/
npm start         # serves / (static) and /api/* (API)
```

### Available Scripts

- Client:
  - `npm run dev` – start Vite dev server
  - `npm run build` – production build
  - `npm run preview` – preview built client
  - `npm run server` – start json-server on port 3001
  - `npm run lint` – lint

- Server:
  - `npm run dev` – start Express with `--watch`
  - `npm start` – start Express
  - `npm run build:ui` – build client and copy to `server/dist/`

### API (WIP)

Base URL (server): `http://localhost:${PORT}/api`

- **GET** `/api/apps`
  - Query params (optional): `page`, `limit`
  - Returns: list of applications (pagination WIP)

- **GET** `/api/apps/search`
  - Query params (optional): `query`, `status`, `page`, `limit`
  - Returns: filtered applications (pagination WIP)

Planned:
- **POST** `/api/apps` – create application
- **PUT** `/api/apps/:id` – update application
- **DELETE** `/api/apps/:id` – delete application
- **GET** `/api/apps/count` – total count

Mock API (json-server):
- Base URL: `http://localhost:3001/apps`
- Supports RESTful endpoints backed by `client/db.json`

### Frontend Integration Notes

- `client/src/services/appsService.js` currently:
  - Uses `baseUrl = "/apps"`
  - Some methods return stubbed data (e.g., `createApp`, `getAppsNum`, `search`, `updateApp`, `deleteApp`)
- When switching to the real backend, update:
  - `baseUrl` to `"/api/apps"`
  - Replace stubbed `Promise.resolve(...)` with real Axios calls

### Roadmap

- **Data Layer**: Implement Mongoose models and connect `server/services/appsService.js`
- **Endpoints**: Implement POST/PUT/DELETE/COUNT and pagination
- **Client API**: Wire real requests and align base URL with backend
- **Validation**: Complete `appFormValidator.js` integration
- **UX**: Improve search, filters, and status management
- **Testing**: Add unit/integration tests for client and server

### Contributing

- Use feature branches and conventional commit messages if possible.
- Run `npm run lint` in `client` before opening PRs.

### License

MIT
```

If you want, I can also generate separate `README.md` files for `client/` and `server/` that go deeper into each side.
