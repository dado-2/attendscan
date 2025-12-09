# AttendScan Backend - Setup Guide

## Installation

```bash
# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Start development server
npm run dev
```

The server will run on `http://localhost:5000`

## Environment Setup

Edit `.env` with your settings:

```env
# Local MongoDB (default)
MONGODB_URI=mongodb://localhost:27017/attendscan

# OR MongoDB Atlas Cloud
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/attendscan

PORT=5000
JWT_SECRET=change-this-in-production
```

## API Endpoints

### Auth Routes (`/api/auth`)

#### Teacher Login
```
POST /api/auth/teacher-login
Content-Type: application/json

{
  "name": "John Doe",
  "code": "SAMS2025m3ady"
}

Response:
{
  "token": "eyJhbGc...",
  "user": {
    "id": "507f...",
    "name": "John Doe",
    "year": "Teacher",
    "isTeacher": true
  }
}
```

#### Student Login
```
POST /api/auth/student-login
Content-Type: application/json

{
  "name": "Jane Smith",
  "year": "First",
  "group": "A"
}

Response:
{
  "token": "eyJhbGc...",
  "user": {
    "id": "507f...",
    "name": "Jane Smith",
    "year": "First",
    "isTeacher": false
  }
}
```

### Attendance Routes (`/api/attendance`)

All attendance routes require JWT token in header:
```
Authorization: Bearer <token>
```

#### Generate QR Code (Teachers Only)
```
POST /api/attendance/generate-qr
Authorization: Bearer <token>
Content-Type: application/json

{
  "subject": "Mathematics 101"
}

Response:
{
  "_id": "507f...",
  "subject": "Mathematics 101",
  "qrData": "{...}",
  "expiresAt": "2025-12-07T10:30:00Z"
}
```

#### Scan QR Code (Students Only)
```
POST /api/attendance/scan-qr
Authorization: Bearer <token>
Content-Type: application/json

{
  "qrData": "{\"teacherId\":\"...\",\"subject\":\"Math\"}"
}

Response:
{
  "success": true,
  "message": "Attendance marked for Mathematics 101",
  "attendance": {
    "_id": "507f...",
    "subject": "Mathematics 101",
    "scannedAt": "2025-12-06T10:30:00Z",
    "status": "present"
  }
}
```

#### Get Attendance Logs
```
GET /api/attendance/logs
Authorization: Bearer <token>

Response:
[
  {
    "_id": "507f...",
    "studentId": {
      "_id": "507f...",
      "name": "Jane Smith",
      "year": "First"
    },
    "teacherId": {
      "_id": "507f...",
      "name": "John Doe"
    },
    "subject": "Mathematics 101",
    "scannedAt": "2025-12-06T10:30:00Z",
    "status": "present"
  }
]
```

## Database Schema

### Teacher Collection
```javascript
{
  name: String,
  email: String (unique),
  code: String (hashed),
  department: String,
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Student Collection
```javascript
{
  name: String,
  email: String (unique),
  year: String ('First' | 'Second' | 'Third' | 'Fourth'),
  group: String,
  rollNumber: String (unique),
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Attendance Collection
```javascript
{
  studentId: ObjectId (ref: Student),
  teacherId: ObjectId (ref: Teacher),
  subject: String,
  qrCodeId: ObjectId (ref: QRCode),
  scannedAt: Date,
  status: String ('present' | 'absent' | 'late'),
  createdAt: Date,
  updatedAt: Date
}
```

### QRCode Collection
```javascript
{
  teacherId: ObjectId (ref: Teacher),
  subject: String,
  qrData: String,
  expiresAt: Date,
  isActive: Boolean,
  scannedCount: Number,
  createdAt: Date,
  updatedAt: Date
}
```

## Features

✅ JWT Authentication
✅ Password hashing with bcryptjs
✅ MongoDB integration
✅ CORS enabled for frontend
✅ Error handling
✅ Token verification
✅ Role-based access control

## Development Scripts

```bash
npm start    # Run production server
npm run dev  # Run with nodemon (auto-reload)
```

## Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution**: Start MongoDB service
```bash
# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod

# Windows (if installed as service)
net start MongoDB
```

### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::5000
```
**Solution**: Kill process on port 5000 or change PORT in .env

### JWT Verification Failed
**Solution**: Ensure both frontend and backend use the same JWT_SECRET

## Production Checklist

- [ ] Change JWT_SECRET in .env
- [ ] Set MONGODB_URI to production MongoDB
- [ ] Enable HTTPS only
- [ ] Set appropriate CORS origins
- [ ] Add input validation
- [ ] Implement rate limiting
- [ ] Add logging
- [ ] Setup monitoring
- [ ] Configure backup strategy
