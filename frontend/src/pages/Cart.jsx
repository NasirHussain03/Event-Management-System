import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import CartItem from '../components/CartItem';
import { Link, useNavigate } from 'react-router-dom';

export default function CartPage() {
  const { items, updateQty, removeItem, subtotal } = useContext(CartContext);
  const nav = useNavigate();

  if (!items.length) return (
    <div style={{ padding: 20 }}>
      <h2>Your cart is empty</h2>
      <Link to="/">Browse products</Link>
    </div>
  );

  return (
    <div style={{ padding: 20, maxWidth: 900, margin: '0 auto' }}>
      <h2>Your Cart</h2>
      <div>
        {items.map(it => (
          <CartItem key={it.product} item={it} onChangeQty={(id, qty) => updateQty(id, qty)} onRemove={(id) => removeItem(id)} />
        ))}
      </div>

      <div style={{ marginTop: 20, textAlign: 'right' }}>
        <h3>Subtotal: ₹{subtotal.toFixed(2)}</h3>
        <button onClick={() => nav('/checkout')} style={{ padding: '8px 14px', marginRight: 10 }}>Proceed to Checkout</button>
        <Link to="/">Continue Shopping</Link>
      </div>
    </div>
  );
}
