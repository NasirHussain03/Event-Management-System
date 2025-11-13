import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../api/axios';
import { useNavigate } from 'react-router-dom';

export default function AdminDashboard(){
  const { user } = useContext(AuthContext);
  const [users, setUsers] = useState([]);
  const nav = useNavigate();

  useEffect(()=>{
    if(!user || user.role!=='admin'){ nav('/login'); return; }
    api.get('/admin/users').then(r=>setUsers(r.data)).catch(()=>{});
  },[user, nav]);

  return (
    <div>
      <h2>Admin Dashboard</h2>
      <h3>Users</h3>
      {users.map(u=> <div key={u._id}>{u.name} — {u.email} — {u.role}</div>)}
    </div>
  );
}
