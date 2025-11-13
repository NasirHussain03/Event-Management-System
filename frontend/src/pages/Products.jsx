import React, { useEffect, useState, useContext } from "react";
import api from "../api/axios";
import { Link } from "react-router-dom";
import sampleProducts from "../sampleProducts";
import { CartContext } from "../context/CartContext";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addItem } = useContext(CartContext);
  const [added, setAdded] = useState({});

  useEffect(() => {
    api
      .get("/products")
      .then((r) =>
        setProducts(
          Array.isArray(r.data) && r.data.length ? r.data : sampleProducts
        )
      )
      .catch(() => setProducts(sampleProducts))
      .finally(() => setLoading(false));
  }, []);

  const onAdd = (p) => {
    addItem(p, 1);
    setAdded((prev) => ({ ...prev, [p._id]: true }));
    setTimeout(() => setAdded((prev) => ({ ...prev, [p._id]: false })), 1400);
  };

  return (
    <div className="container">
      <h1>Products</h1>
      {loading ? (
        <p>Loading products...</p>
      ) : (
        <div className="product-grid">
          {products.map((p) => {
            const img =
              p.images && p.images.length
                ? p.images[0]
                : "https://via.placeholder.com/800x600?text=No+Image";
            return (
              <div className="card" key={p._id}>
                <img
                  loading="lazy"
                  src={img}
                  alt={p.title}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src =
                      "https://via.placeholder.com/800x600?text=No+Image";
                  }}
                />
                <div className="card-body">
                  <h3 className="card-title">{p.title}</h3>
                  <p className="card-desc">{p.description?.slice(0, 120)}</p>
                </div>
                <div className="card-footer">
                  <div className="price">₹{p.price}</div>
                  <div>
                    <Link
                      className="btn secondary"
                      to={`/product/${p._id}`}
                      style={{ marginRight: 8 }}
                    >
                      View
                    </Link>
                    <button className="btn" onClick={() => onAdd(p)}>
                      {added[p._id] ? "Added" : "Add"}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
