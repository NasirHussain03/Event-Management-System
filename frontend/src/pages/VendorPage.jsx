import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../api/axios';
import { useNavigate } from 'react-router-dom';

export default function VendorPage(){
  const { user } = useContext(AuthContext);
  const [products, setProducts] = useState([]);
  const nav = useNavigate();

  useEffect(()=>{
    if(!user){ nav('/login'); return; }
    if(user.role !== 'vendor'){ /* show vendor creation link or message */ }
    api.get('/vendor/products').then(r=>setProducts(r.data)).catch(()=>{});
  },[user, nav]);

  return (
    <div>
      <h2>Vendor Page</h2>
      <p>Welcome, {user?.name}</p>
      <div>
        {products.map(p=>(
          <div key={p._id} style={{border:'1px solid #eee', padding:8, marginBottom:6}}>
            <strong>{p.title}</strong> — ₹{p.price}
          </div>
        ))}
      </div>
    </div>
  );
}
