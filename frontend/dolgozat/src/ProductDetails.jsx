// src/ProductDetails.jsx
import { useEffect, useState } from "react";
import { getProductById } from "./api";

export default function ProductDetails({ id }) {
  const [product, setProduct] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const data = await getProductById(id);
        setProduct(data);
      } catch (err) {
        console.error(err);
        setError(err.message);
      }
    }

    load();
  }, [id]);

  if (error) return <p style={{ color: "red" }}>Hiba: {error}</p>;
  if (!product) return <p>Betöltés...</p>;

  return (
    <div>
      <h2>{product.name ?? product.Name}</h2>
      <p>Ár: {product.price ?? product.Price} Ft</p>
    </div>
  );
}
