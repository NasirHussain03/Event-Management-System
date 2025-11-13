import React, { useState, useContext } from 'react';
import api from '../api/axios';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Signup(){
  const [name,setName]=useState(''); const [email,setEmail]=useState(''); const [password,setPassword]=useState('');
  const [role,setRole]=useState('user');
  const { login } = useContext(AuthContext);
  const nav = useNavigate();

  const submit = async (e)=>{
    e.preventDefault();
    try{
      const res = await api.post('/auth/signup',{ name, email, password, role });
      login(res.data);
      nav('/');
    }catch(err){ alert(err.response?.data?.msg || 'Signup failed'); }
  };

  return (
    <div style={{ maxWidth:450, margin:'20px auto' }}>
      <h2>Sign Up</h2>
      <form onSubmit={submit} style={{ display:'grid', gap:10 }}>
        <input placeholder="Full name" value={name} onChange={e=>setName(e.target.value)} required />
        <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required />
        <input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} required />
        <select value={role} onChange={e=>setRole(e.target.value)}>
          <option value="user">User</option>
          <option value="vendor">Vendor</option>
        </select>
        <button>Create account</button>
      </form>
    </div>
  );
}
