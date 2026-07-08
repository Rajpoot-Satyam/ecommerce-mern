// Products.jsx
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/api";

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch all products from backend
    api.get("/products") // if using Vite proxy, you can also do /api/products
      .then((res) => {
        setProducts(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error loading products:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading products...</p>;
  if (products.length === 0) return <p>No products found.</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Products from Backend</h1>
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {products.map((p) => (
          <Link 
            key={p.id} 
            to={`/product/${p.id}`} 
            style={{ textDecoration: "none", color: "inherit", width: "250px", margin: "10px" }}
          >
            <div style={{ border: "1px solid gray", padding: "10px", borderRadius: "8px", height: "200px" }}>
              <h3>{p.name}</h3>
              <p>₹{p.price}</p>
              {p.description && <p style={{ fontSize: "0.9rem", color: "#555" }}>{p.description}</p>}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Products;
