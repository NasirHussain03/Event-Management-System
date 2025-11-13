import React, { useContext, useEffect, useState } from 'react';
import api from '../api/axios';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function OrderHistory() {
  const { user } = useContext(AuthContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const nav = useNavigate();

  useEffect(() => {
    if (!user) { nav('/login'); return; }
    (async () => {
      try {
        const res = await api.get('/orders/my');
        setOrders(res.data);
      } catch (err) {
        alert('Failed to load orders');
      } finally { setLoading(false); }
    })();
  }, [user, nav]);

  if (loading) return <div style={{ padding:20 }}>Loading...</div>;
  if (!orders.length) return <div style={{ padding:20 }}><h3>No orders yet</h3><p><a href="/">Start shopping</a></p></div>;

  return (
    <div style={{ padding:20, maxWidth:900, margin:'0 auto' }}>
      <h2>Your Orders</h2>
      {orders.map(ord => (
        <div key={ord._id} style={{ border:'1px solid #eee', padding:12, marginBottom:12 }}>
          <div style={{ display:'flex', justifyContent:'space-between' }}>
            <div><strong>Order ID:</strong> {ord._id}</div>
            <div><strong>Status:</strong> {ord.status}</div>
          </div>
          <div style={{ marginTop:8 }}>
            <div><strong>Placed:</strong> {new Date(ord.createdAt).toLocaleString()}</div>
            <div><strong>Total:</strong> ₹{Number(ord.total).toFixed(2)}</div>
            <div style={{ marginTop:8 }}>
              <strong>Items:</strong>
              <ul>
                {ord.items.map(it => (
                  <li key={it.product._id || it.product}>{it.product.title || it.product} — {it.qty} × ₹{it.price}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
