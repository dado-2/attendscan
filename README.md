# AttendScan - Smart Attendance Management System

A full-stack QR code-based attendance tracking application with separate frontends for teachers and students.

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ installed
- MongoDB running locally or MongoDB Atlas account
- npm or yarn

### Installation

#### 1. Clone or Extract the Project
```bash
# Extract the provided zip file
```

#### 2. Backend Setup
```bash
cd backend

# Install dependencies
npm install

# Create .env file (copy from .env.example)
cp .env.example .env

# Edit .env if using MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/attendscan
# JWT_SECRET=your-secure-secret-key

# Start the backend server
npm run dev
# Server runs on http://localhost:5000
```

#### 3. Frontend Setup
```bash
# From the root directory
npm install

# Create .env file if needed
echo "VITE_API_URL=http://localhost:5000/api" > .env

# Start the frontend dev server
npm run dev
# Opens at http://localhost:5173
```

## 📋 Features

### For Teachers
- **Secure Login** with unique teacher code (SAMS2025m3ady for demo)
- **Generate QR Codes** for specific subjects
- **View Attendance Logs** showing which students attended
- **Export Attendance** data

### For Students
- **Simple Login** with name, year, and group
- **Scan QR Codes** to mark attendance
- **View Attendance History** personal attendance records
- **Real-time Feedback** when attendance is marked

## 🔐 Authentication

### Teacher Credentials (Demo)
- **Code**: `SAMS2025m3ady`
- Any teacher name is accepted

### Student Credentials
- **Name**: Any text
- **Year**: First, Second, Third, or Fourth
- **Group**: Any text (e.g., A, B, C)

## 📱 API Endpoints

### Authentication
- `POST /api/auth/teacher-login` - Teacher login
- `POST /api/auth/student-login` - Student login
- `POST /api/verify-token` - Verify JWT token

### Attendance
- `POST /api/attendance/generate-qr` - Generate QR code (teachers)
- `POST /api/attendance/scan-qr` - Scan QR code (students)
- `GET /api/attendance/logs` - Get attendance logs

## 🗂️ Project Structure

```
smart-attendance-fixed/
├── frontend/
│   ├── src/
│   │   ├── components/        # React components
│   │   ├── services/api.js    # API client
│   │   ├── App.jsx            # Main app
│   │   └── index.css          # Tailwind styles
│   ├── package.json
│   └── vite.config.js
├── backend/
│   ├── routes/
│   │   ├── auth.js            # Authentication routes
│   │   └── attendance.js      # Attendance routes
│   ├── models/
│   │   ├── Teacher.js
│   │   ├── Student.js
│   │   ├── Attendance.js
│   │   └── QRCode.js
│   ├── config.js              # Configuration
│   ├── server.js              # Express server
│   └── package.json
└── README.md
```

## 🛠️ Development

### Backend Development
```bash
cd backend
npm run dev  # Uses nodemon for auto-reload
```

### Frontend Development
```bash
npm run dev  # Vite dev server with HMR
npm run build  # Production build
npm run preview  # Preview production build
```

## 🔧 Configuration

### Environment Variables

**Backend** (`.env`):
```
MONGODB_URI=mongodb://localhost:27017/attendscan
PORT=5000
JWT_SECRET=your-secret-key-change-in-production
```

**Frontend** (`.env`):
```
VITE_API_URL=http://localhost:5000/api
```

## 📊 Database

### Models
- **Teacher**: Name, email, hashed code, department
- **Student**: Name, email, year, group, roll number
- **Attendance**: Student, teacher, subject, timestamp, status
- **QRCode**: Teacher, subject, expiration, scan count

## 🚀 Deployment

### Deploy Backend
- **Heroku**: `git push heroku main`
- **AWS**: Deploy Node.js app on EC2/Elastic Beanstalk
- **DigitalOcean**: Simple droplet deployment
- **MongoDB Atlas**: Free cloud database

### Deploy Frontend
- **Vercel**: `vercel deploy`
- **Netlify**: Connect GitHub repo
- **GitHub Pages**: Static hosting

## 🐛 Troubleshooting

### Backend won't start
- Check MongoDB connection: `mongod`
- Verify port 5000 is available: `lsof -i :5000`
- Check `.env` file exists

### Frontend can't connect to backend
- Ensure backend is running on port 5000
- Check `VITE_API_URL` in `.env`
- Clear browser cache and localStorage

### QR Code scanning not working
- Check camera permissions in browser
- Use HTTPS in production (QR scanning requires secure context)
- Test with a valid QR code

## 📝 License

MIT License - Feel free to modify and distribute

## 💬 Support

For issues or questions, check the code comments or review API documentation in `backend/routes/`.

---

**Made with ❤️ for education**
