# SocietyConnect

A web-based platform for housing society residents to manage complaints, access bylaws, and view transparent accounts.

## Tech Stack

- **Frontend:** React.js, React Router, Recharts, Axios
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas (Mongoose)
- **Auth:** JWT + bcryptjs

## Features

- JWT-based login/signup with role-based access (Resident & Admin)
- Complaint submission and tracking (Pending / In Progress / Resolved)
- Society bylaw keyword search (MongoDB text index)
- Monthly expense transparency with pie and bar charts
- Admin dashboard to manage complaints and upload accounts

## Project Structure

```
societyconnect/
├── backend/         → Express + Node.js API
└── frontend/        → React application
```

## How to Run Locally

### Backend
```bash
cd backend
npm install
# Add your MongoDB URI and JWT secret to .env
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm start
```

## Environment Variables (backend/.env)

```
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_jwt_secret
PORT=5000
```

## Academic Submission

**College:** DY Patil College, Mulshi, Pune
**Team:** Code Mates
**Course:** MCA
