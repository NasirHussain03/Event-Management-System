import React, { useState, useContext } from 'react';
import api from '../api/axios';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

export default function Login(){
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const { login } = useContext(AuthContext);
  const nav = useNavigate();

  const submit = async (e)=>{
    e.preventDefault();
    try{
      const res = await api.post('/auth/login',{ email, password });
      login(res.data);
      nav('/');
    }catch(err){ alert(err.response?.data?.msg || 'Login failed'); }
  };

  return (
    <div style={{ maxWidth:400, margin:'20px auto' }}>
      <h2>Login</h2>
      <form onSubmit={submit} style={{ display:'grid', gap:10 }}>
        <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required />
        <input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} required />
        <button>Login</button>
      </form>
      <p>Don't have account? <Link to="/signup">Sign up</Link></p>
    </div>
  );
}
