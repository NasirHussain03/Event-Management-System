import React, { useContext, useState } from 'react';
import { CartContext } from '../context/CartContext';
import api from '../api/axios';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

export default function Checkout() {
  const { items, subtotal, clearCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [address, setAddress] = useState('');
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();

  const placeOrder = async (e) => {
    e.preventDefault();
    if (!items.length) return alert('Cart is empty');
    setLoading(true);
    try {
      const payloadItems = items.map(it => ({ product: it.product, qty: it.qty, price: it.price }));
      const payload = { items: payloadItems, total: subtotal, shipping: { name, email, address } };
      await api.post('/orders', payload);
      clearCart();
      setLoading(false);
      nav('/orders');
    } catch (err) {
      setLoading(false);
      alert(err?.response?.data?.msg || 'Order failed');
    }
  };

  return (
    <div style={{ padding: 20, maxWidth: 800, margin: '0 auto' }}>
      <h2>Checkout</h2>
      <form onSubmit={placeOrder} style={{ display: 'grid', gap: 12 }}>
        <div><label>Name</label><br /><input value={name} onChange={e => setName(e.target.value)} required /></div>
        <div><label>Email</label><br /><input value={email} onChange={e => setEmail(e.target.value)} required /></div>
        <div><label>Address</label><br /><textarea value={address} onChange={e => setAddress(e.target.value)} required rows={3} /></div>

        <div>
          <h4>Order summary</h4>
          {items.map(it => (
            <div key={it.product} style={{ display:'flex', justifyContent:'space-between' }}>
              <div>{it.title} x {it.qty}</div>
              <div>₹{(it.price * it.qty).toFixed(2)}</div>
            </div>
          ))}
          <div style={{ marginTop:8, fontWeight:'bold' }}>Total: ₹{subtotal.toFixed(2)}</div>
        </div>

        <div><button type="submit" disabled={loading}>{loading ? 'Placing order...' : 'Place Order'}</button></div>
      </form>
    </div>
  );
}
