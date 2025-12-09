
import React,{useState} from 'react';
import { studentLogin } from '../services/api.js';

export default function AuthCard({onLogin, onBack}){
  const [name,setName]=useState('');
  const [year,setYear]=useState('First');
  const [group,setGroup]=useState('A');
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

      const user = await studentLogin(name, year, group);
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
          <h2 className="text-2xl font-bold text-center">Student Login</h2>
          <p className="text-sm text-gray-500 mt-1 text-center">Enter your details to continue</p>

          <div className="mt-6 space-y-4">
            <label className="label" htmlFor="name">Name</label>
            <input id="name" className="input" placeholder="Your name" value={name} onChange={e=>setName(e.target.value)} />

            <label className="label" htmlFor="year">Year</label>
            <select id="year" className="select" value={year} onChange={e=>setYear(e.target.value)}>
              <option>First</option><option>Second</option><option>Third</option><option>Fourth</option>
            </select>

            <label className="label" htmlFor="group">Group</label>
            <input id="group" className="input" placeholder="e.g. A" value={group} onChange={e=>setGroup(e.target.value)} />

            {error && <div className="p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg text-sm">{error}</div>}
          </div>

          <div className="mt-6 flex gap-3">
            <button 
              className="btn btn-primary flex-1 disabled:opacity-60" 
              onClick={handleLogin}
              disabled={loading}
            >
              {loading ? 'Signing in...' : 'Continue'}
            </button>
            {onBack && <button className="btn btn-ghost flex-1" onClick={onBack}>Back</button>}
          </div>
        </div>
      </div>
    </div>
  )
}
