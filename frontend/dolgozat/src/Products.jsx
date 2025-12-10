// src/Products.jsx
import { useEffect, useState } from "react";
import { getProducts } from "./api";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const data = await getProducts();
        console.log("API válasz:", data);
        setProducts(data);
      } catch (err) {
        console.error(err);
        setError(err.message);
      }
    }

    load();
  }, []);

  return (
    <div>
      <h1>Termékek</h1>

      {error && <p style={{ color: "red" }}>Hiba: {error}</p>}

      <ul>
        {products.map((p) => (
          <li key={p.id ?? p.Id}>
            {p.name ?? p.Name} – {p.price ?? p.Price} Ft
          </li>
        ))}
      </ul>
    </div>
  );
}
