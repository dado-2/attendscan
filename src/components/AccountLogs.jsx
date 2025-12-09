import React, { useEffect, useState } from 'react';
import { getAttendanceLogs } from '../services/api.js';

export default function AccountLogs({user}){
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchLogs();
  }, []);

  const fetchLogs = async () => {
    try {
      setLoading(true);
      const data = await getAttendanceLogs();
      setLogs(data);
    } catch (err) {
      setError(err.message || 'Failed to fetch logs');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2 className="font-bold text-xl">Logs</h2>
      <p className="text-sm text-gray-500">Recent activity</p>
      
      {error && (
        <div className="mt-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg text-sm">
          {error}
        </div>
      )}

      {loading && (
        <div className="mt-4 p-3 bg-blue-50 border border-blue-400 text-blue-700 rounded-lg text-sm">
          ⏳ Loading logs...
        </div>
      )}

      {!loading && logs.length === 0 && (
        <div className="mt-4 grid gap-3">
          <div className="rounded-xl border p-4 bg-white/80">No logs yet. {user?.isTeacher ? 'Create a QR code and students can scan it.' : 'Scan QR codes to mark attendance.'}</div>
        </div>
      )}

      {!loading && logs.length > 0 && (
        <div className="mt-4 grid gap-3">
          {logs.map((log) => (
            <div key={log._id} className="rounded-xl border p-4 bg-white/80 hover:shadow-md transition">
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-semibold text-sm">
                    {user?.isTeacher ? log.studentId?.name : log.teacherId?.name} - {log.subject}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    {new Date(log.scannedAt).toLocaleString()}
                  </p>
                </div>
                <span className={`px-2 py-1 text-xs font-medium rounded ${
                  log.status === 'present' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                }`}>
                  {log.status.toUpperCase()}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}