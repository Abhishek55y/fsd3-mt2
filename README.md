# Campus Lost and Found Portal

Full-stack web application built for the **Full Stack Development – MT2 Practical Examination**. Students can report lost or found items on campus, search and filter submitted reports, view full report details, and update an item's status when claimed or returned.

> **Note on naming:** This local project folder is named `fsd3-project`. Per the exam PDF, create your GitHub repository as **`fsd3-mt2`** if required by your submission form, then push this folder's contents to it.

## Tech Stack

- **Frontend:** React.js (Vite), React Router, Vanilla CSS, Fetch API
- **Backend:** Node.js, Express.js, CORS, dotenv
- **Database:** MongoDB & Mongoose (`CampusLostFoundDB` / `items` collection)

## Project Structure

```text
fsd3-project/
├── frontend/
│   ├── public/
│   │   ├── _redirects
│   │   └── favicon.svg
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── ItemForm.jsx
│   │   │   ├── ItemList.jsx
│   │   │   ├── StatusBadge.jsx
│   │   │   └── Footer.jsx
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── ReportItem.jsx
│   │   │   ├── BrowseItems.jsx
│   │   │   └── ItemDetails.jsx
│   │   ├── services/
│   │   │   ├── item.service.js
│   │   │   └── dashboard.service.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   ├── .gitignore
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   └── Item.js
│   ├── controllers/
│   │   ├── item.controller.js
│   │   └── dashboard.controller.js
│   ├── routes/
│   │   ├── item.routes.js
│   │   └── dashboard.routes.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js
├── .gitignore
└── README.md
```

## Features

1. **Dashboard (`/`)** – Displays total reports, lost items, found items, open reports, and returned items, plus category distribution and recent reports.
2. **Report Item (`/report`)** – Validated form for submitting lost or found item reports. Every new report defaults to status `Open`.
3. **Browse Items (`/items`)** – Displays all reports with live search by item name, filters by type (`Lost`/`Found`), category, and status, plus delete confirmation.
4. **Item Details (`/items/:id`)** – Displays complete item details and timestamps, supports updating status (`Open`, `Claimed`, `Returned`), editing details, and deleting the report.
5. **Student Footer** – Persistent footer on all pages displaying student name and roll number.

## Database Schema

- **Database:** `CampusLostFoundDB`
- **Collection:** `items`
- **Fields:**
  - `itemName` (`String`, required)
  - `description` (`String`, required)
  - `reportType` (`String`, enum: `Lost`, `Found`, required)
  - `category` (`String`, enum: `Electronics`, `ID Card`, `Books`, `Bags`, `Accessories`, `Other`, required)
  - `location` (`String`, required)
  - `reportDate` (`Date`, required)
  - `studentName` (`String`, required)
  - `rollNumber` (`String`, required)
  - `contactEmail` (`String`, required, valid email)
  - `status` (`String`, enum: `Open`, `Claimed`, `Returned`, default: `Open`)
  - `createdAt`, `updatedAt` (automatic via `timestamps: true`)

## REST API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/api/items` | Create a lost/found item report |
| `GET` | `/api/items` | Get all item reports (supports `search`, `reportType`, `category`, `status` query params) |
| `GET` | `/api/items/:id` | Get item report details |
| `PUT` | `/api/items/:id` | Update item details or status |
| `DELETE` | `/api/items/:id` | Delete an item report |
| `GET` | `/api/dashboard` | Get dashboard statistics (`totalReports`, `totalLost`, `totalFound`, `totalOpen`, `totalClaimed`, `totalReturned`) |
| `GET` | `/api/health` | API health check |

## Local Setup & Execution

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env
```

Edit `backend/.env` with your MongoDB connection string:

```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/CampusLostFoundDB?retryWrites=true&w=majority
FRONTEND_URL=http://localhost:5173
```

Start the backend server:

```bash
npm run dev
# or for production:
npm start
```

### 2. Frontend

Open a second terminal:

```bash
cd frontend
npm install
cp .env.example .env
```

Edit `frontend/.env` with your actual name and roll number (shown in the footer on all pages):

```env
VITE_API_BASE_URL=http://localhost:5000/api
VITE_STUDENT_NAME=Your Full Name
VITE_ROLL_NUMBER=Your Roll Number
```

Start the frontend dev server:

```bash
npm run dev
```

Visit `http://localhost:5173`.

## Deployment on Render

### Backend (Web Service)
- **Root Directory:** `backend`
- **Build Command:** `npm install`
- **Start Command:** `npm start`
- **Environment Variables:**
  - `MONGO_URI` – Your MongoDB Atlas connection string
  - `FRONTEND_URL` – Your deployed Render frontend URL (e.g., `https://fsd3-mt2-frontend.onrender.com`)

### Frontend (Static Site)
- **Root Directory:** `frontend`
- **Build Command:** `npm install && npm run build`
- **Publish Directory:** `dist`
- **Environment Variables:**
  - `VITE_API_BASE_URL` – `https://<your-backend-service>.onrender.com/api`
  - `VITE_STUDENT_NAME` – Your Full Name
  - `VITE_ROLL_NUMBER` – Your Roll Number
- **Redirects/Rewrites:** Add rewrite rule `/*` → `/index.html` (Rewrite). Also included in `frontend/public/_redirects`.

## GitHub Submission Checklist

- [ ] Replace `VITE_STUDENT_NAME` and `VITE_ROLL_NUMBER` (or defaults in `frontend/src/components/Footer.jsx`) with your real name and roll number.
- [ ] Confirm `node_modules/` and `.env` are **not** committed.
- [ ] Push to your GitHub repository (`fsd3-mt2` per the exam PDF):

```bash
git remote add origin https://github.com/<your-username>/fsd3-mt2.git
git push -u origin main
```
