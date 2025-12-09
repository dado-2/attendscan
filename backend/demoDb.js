// Simple in-memory database for demo mode
const db = {
  teachers: new Map(),
  students: new Map(),
  attendance: [],
  qrcodes: new Map(),
};

// Demo teacher
db.teachers.set('demo-teacher-1', {
  _id: 'demo-teacher-1',
  name: 'Demo Teacher',
  code: 'SAMS2025m3ady',
  department: 'General',
  isActive: true,
});

export default db;
