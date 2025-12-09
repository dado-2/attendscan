import React,{useState, Suspense, lazy} from 'react';
const QRMaker = lazy(() => import('./QRMaker.jsx'));
const QRScanner = lazy(() => import('./QRScanner.jsx'));
const AccountLogs = lazy(() => import('./AccountLogs.jsx'));
import { logout } from '../services/api.js';

export default function Dashboard({user, onLogout}){
  const [page,setPage]=useState(user?.isTeacher ? 'qrmake' : 'scan');
  const canCreate = !!user?.isTeacher;

  const handleLogout = () => {
    logout();
    onLogout();
  };

  return (
    <div className="container-app py-10">
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src="/src/assets/attendscan-logo.svg" alt="AttendScan" className="h-10 w-10"/>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">AttendScan</h1>
            <p className="text-gray-500">Welcome, {user.name} {canCreate ? '(Teacher)' : '(Student)'} </p>
          </div>
        </div>
        <button className="btn btn-ghost" onClick={handleLogout}>Logout</button>
      </header>

      <div className="mt-6">
        <div className="tabs">
          {canCreate && (
            <button className={`tab ${page==='qrmake'?'tab-active':''}`} onClick={()=>setPage('qrmake')}>Create QR</button>
          )}
          <button className={`tab ${page==='scan'?'tab-active':''}`} onClick={()=>setPage('scan')}>Scan</button>
          <button className={`tab ${page==='logs'?'tab-active':''}`} onClick={()=>setPage('logs')}>Logs</button>
        </div>
      </div>

      <div className="mt-6">
        <Suspense fallback={<div className="card p-6">Loading...</div>}>
          {page==='qrmake' && canCreate && <div className="card"><QRMaker user={user}/></div>}
          {page==='scan' && <div className="card"><QRScanner user={user}/></div>}
          {page==='logs' && <div className="card"><AccountLogs user={user}/></div>}
          {page==='qrmake' && !canCreate && (
            <div className="card text-red-600">Access denied. Only teachers can create QR codes.</div>
          )}
        </Suspense>
      </div>
    </div>
  )
}
