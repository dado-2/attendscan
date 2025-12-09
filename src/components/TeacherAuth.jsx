import React, { useState } from 'react';
import { teacherLogin } from '../services/api.js';

export default function TeacherAuth({ onLogin }) {
  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setError('');
    setLoading(true);

    try {
      if (!name.trim()) {
        setError('Please enter your name');
        return;
      }
      if (!code.trim()) {
        setError('Please enter teacher code');
        return;
      }

      const user = await teacherLogin(name, code);
      onLogin(user);
    } catch (err) {
      setError(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-app">
      <div className="py-6">
        {/* Attendance Matters Banner */}
        <div className="mb-8 rounded-xl overflow-hidden shadow-lg">
          <img src="/src/assets/attendance-matters.svg" alt="Attendance Matters" className="w-full h-auto" />
        </div>

        <div className="card max-w-md mx-auto">
          <div className="flex justify-center mb-6">
            <img src="/src/assets/attendscan-logo.svg" alt="AttendScan" className="h-16 w-16" />
          </div>
          <h2 className="text-2xl font-bold text-center">Teacher Login</h2>
          <p className="text-sm text-gray-500 mt-1 text-center">Enter your credentials to create QR codes</p>

          <div className="mt-6 space-y-4">
            <label className="label" htmlFor="teacher-name">Full Name</label>
            <input
              id="teacher-name"
              className="input"
              placeholder="Your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <label className="label" htmlFor="teacher-code">Teacher Code</label>
            <input
              id="teacher-code"
              type="password"
              className="input"
              placeholder="Enter teacher code"
              value={code}
              onChange={(e) => setCode(e.target.value)}
            />

            {error && <div className="p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg text-sm">{error}</div>}
          </div>

          <div className="mt-6">
            <button 
              className="btn btn-primary w-full disabled:opacity-60" 
              onClick={handleLogin}
              disabled={loading}
            >
              {loading ? 'Signing in...' : 'Sign In as Teacher'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
