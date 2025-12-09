
import React, { useState } from 'react';
import Dashboard from './components/Dashboard.jsx';
import AuthCard from './components/AuthCard.jsx';
import TeacherAuth from './components/TeacherAuth.jsx';
import RoleSelection from './components/RoleSelection.jsx';

export default function App(){
  const [user, setUser] = useState(null);
  const [selectedRole, setSelectedRole] = useState(null);

  if (user) return <Dashboard user={user} onLogout={() => { setUser(null); setSelectedRole(null); }} />;
  if (!selectedRole) return <RoleSelection onSelectRole={setSelectedRole} />;
  if (selectedRole === 'teacher') return <TeacherAuth onLogin={setUser} />;
  if (selectedRole === 'student') return <AuthCard onLogin={setUser} onBack={() => setSelectedRole(null)} />;
}
