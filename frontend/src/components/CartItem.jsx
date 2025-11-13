import React from 'react';

export default function CartItem({ item, onChangeQty, onRemove }) {
  const { product, title, price, qty } = item;
  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', borderBottom: '1px solid #eee', padding: 12 }}>
      <div style={{ flex: 2 }}>
        <strong>{title}</strong>
        <div style={{ color: '#666', fontSize: 13 }}>ID: {product}</div>
      </div>
      <div style={{ flex: 1 }}>₹{Number(price).toFixed(2)}</div>
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 8 }}>
        <button onClick={() => onChangeQty(product, Math.max(1, qty - 1))}>-</button>
        <input value={qty} onChange={e => onChangeQty(product, Number(e.target.value || 1))} style={{ width: 50, textAlign: 'center' }} />
        <button onClick={() => onChangeQty(product, qty + 1)}>+</button>
      </div>
      <div style={{ flex: 1 }}>₹{(Number(price) * Number(qty)).toFixed(2)}</div>
      <div><button onClick={() => onRemove(product)}>Remove</button></div>
    </div>
  );
}
