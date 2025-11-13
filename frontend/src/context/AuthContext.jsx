import React, { createContext, useState, useEffect } from 'react';
export const AuthContext = createContext();

export const AuthProvider = ({children})=>{
  const [user, setUser] = useState(()=> JSON.parse(localStorage.getItem('user')) || null);
  const [token, setToken] = useState(()=> localStorage.getItem('token') || null);

  useEffect(()=>{
    if(token) localStorage.setItem('token', token); else localStorage.removeItem('token');
    if(user) localStorage.setItem('user', JSON.stringify(user)); else localStorage.removeItem('user');
  },[user, token]);

  const login = (data)=> { setToken(data.token); setUser(data.user); };
  const logout = ()=> { setToken(null); setUser(null); localStorage.removeItem('token'); localStorage.removeItem('user'); };

  return <AuthContext.Provider value={{user, token, login, logout}}>{children}</AuthContext.Provider>
};
