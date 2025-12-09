import React from 'react';

export default function RoleSelection({ onSelectRole }) {
  return (
    <div className="container-app">
      <div className="py-6">
        {/* Attendance Matters Banner */}
        <div className="mb-8 rounded-xl overflow-hidden shadow-lg">
          <img src="/src/assets/attendance-matters.svg" alt="Attendance Matters" className="w-full h-auto" />
        </div>

        <div className="flex items-center justify-center min-h-screen">
          <div className="w-full max-w-md">
            <div className="card">
              <div className="flex justify-center mb-8">
                <img src="/src/assets/attendscan-logo.svg" alt="AttendScan" className="h-20 w-20" />
              </div>
              <h1 className="text-3xl font-bold text-center">AttendScan</h1>
              <p className="text-sm text-gray-500 mt-1 text-center">Smart Attendance Management System</p>

              <div className="mt-8 space-y-4">
                <button
                  onClick={() => onSelectRole('teacher')}
                  className="w-full p-4 border-2 border-purple-200 rounded-xl hover:bg-purple-50 hover:border-purple-400 transition text-left"
                >
                  <div className="font-bold text-lg text-purple-700">👨‍🏫 Teacher</div>
                  <p className="text-sm text-gray-600 mt-1">Create and manage QR codes for attendance</p>
                </button>

                <button
                  onClick={() => onSelectRole('student')}
                  className="w-full p-4 border-2 border-indigo-200 rounded-xl hover:bg-indigo-50 hover:border-indigo-400 transition text-left"
                >
                  <div className="font-bold text-lg text-indigo-700">👨‍🎓 Student</div>
                  <p className="text-sm text-gray-600 mt-1">Scan QR codes to mark your attendance</p>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
