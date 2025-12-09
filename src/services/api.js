const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5002/api';

// Get token from localStorage
const getToken = () => localStorage.getItem('token');

// Teacher Login
export async function teacherLogin(name, code) {
  try {
    const response = await fetch(`${API_URL}/auth/teacher-login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, code }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Teacher login failed');
    }

    const data = await response.json();
    localStorage.setItem('token', data.token);
    return data.user;
  } catch (error) {
    throw error;
  }
}

// Student Login
export async function studentLogin(name, year, group) {
  try {
    const response = await fetch(`${API_URL}/auth/student-login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, year, group }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Student login failed');
    }

    const data = await response.json();
    localStorage.setItem('token', data.token);
    return data.user;
  } catch (error) {
    throw error;
  }
}

// Generate QR Code
export async function generateQR(subject) {
  try {
    const response = await fetch(`${API_URL}/attendance/generate-qr`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${getToken()}`,
      },
      body: JSON.stringify({ subject }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to generate QR');
    }

    return await response.json();
  } catch (error) {
    throw error;
  }
}

// Scan QR Code
export async function scanQR(qrData) {
  try {
    const response = await fetch(`${API_URL}/attendance/scan-qr`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${getToken()}`,
      },
      body: JSON.stringify({ qrData }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to scan QR');
    }

    return await response.json();
  } catch (error) {
    throw error;
  }
}

// Get Attendance Logs
export async function getAttendanceLogs() {
  try {
    const response = await fetch(`${API_URL}/attendance/logs`, {
      headers: {
        'Authorization': `Bearer ${getToken()}`,
      },
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to fetch logs');
    }

    return await response.json();
  } catch (error) {
    throw error;
  }
}

// Logout
export function logout() {
  localStorage.removeItem('token');
}

// Check if user is logged in
export function isLoggedIn() {
  return !!getToken();
}
