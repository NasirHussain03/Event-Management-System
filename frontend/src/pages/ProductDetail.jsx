import React, { useEffect, useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { CartContext } from '../context/CartContext';

export default function ProductDetail() {
  const { id } = useParams();
  const nav = useNavigate();
  const { addItem } = useContext(CartContext);

  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(false);
  const [adding, setAdding] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    api.get(`/products/${id}`)
      .then(res => { if (!mounted) return; setProduct(res.data); setQty(res.data.quantity && res.data.quantity>0?1:0); })
      .catch(err => { console.error(err); alert('Failed to load product'); nav('/'); })
      .finally(()=> mounted && setLoading(false));
    return ()=> mounted=false;
  }, [id, nav]);

  if (loading) return <div style={{ padding: 20 }}>Loading product...</div>;
  if (!product) return null;

  const available = product.quantity ?? 9999;

  const handleAdd = async () => {
    if (qty < 1) return alert('Quantity must be at least 1');
    if (available !== 9999 && qty > available) return alert(`Only ${available} available`);
    try {
      setAdding(true);
      addItem(product, qty);
      setMessage(`${qty} × "${product.title}" added to cart`);
      setTimeout(()=>setMessage(''),2500);
    } catch (err) {
      console.error(err);
      alert('Failed to add item to cart');
    } finally { setAdding(false); }
  };

  return (
    <div style={{ padding: 20, maxWidth: 900, margin: '0 auto' }}>
      <button onClick={() => nav(-1)} style={{ marginBottom: 12 }}>← Back</button>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        <div style={{ border: '1px solid #eee', padding: 12, minHeight: 220 }}>
          {product.images && product.images.length ? (
            <img src={product.images[0]} alt={product.title} style={{ maxWidth: '100%', maxHeight: 320, objectFit: 'cover' }} />
          ) : (
            <div style={{ height: 220, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#999' }}>No image available</div>
          )}
        </div>

        <div>
          <h1 style={{ marginTop: 0 }}>{product.title}</h1>
          <p style={{ color: '#666' }}>{product.description}</p>

          <div style={{ marginTop: 12 }}>
            <strong style={{ fontSize: 20 }}>₹{Number(product.price || 0).toFixed(2)}</strong>
            <div style={{ color: '#666', marginTop: 6 }}>{available === 9999 ? 'In stock' : `Available: ${available}`}</div>
          </div>

          <div style={{ marginTop: 18, display: 'flex', alignItems: 'center', gap: 12 }}>
            <label>Qty:
              <input type="number" min="1" step="1" value={qty} onChange={e=>{const v=Number(e.target.value||1); if(v<1) return setQty(1); if(available!==9999 && v>available) return setQty(available); setQty(v);}} style={{ width:80, marginLeft:8 }} />
            </label>

            <button onClick={handleAdd} disabled={adding || (available!==9999 && available<=0)} style={{ padding:'8px 16px' }}>
              {adding ? 'Adding...' : 'Add to Cart'}
            </button>

            <button onClick={()=>{ addItem(product,1); nav('/cart'); }} style={{ padding:'8px 12px' }}>Buy Now</button>
          </div>

          {message && <div style={{ marginTop:12, padding:10, background:'#f0fff4', border:'1px solid #d4f5dd', color:'#064e3b' }}>{message}</div>}

          <div style={{ marginTop:18, fontSize:13, color:'#444' }}>
            <div><strong>Category:</strong> {product.category || 'General'}</div>
            <div style={{ marginTop:6 }}><strong>Vendor:</strong> {product.vendor?.name || 'Unknown'}</div>
            <div style={{ marginTop:6 }}><strong>Product ID:</strong> {product._id}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
