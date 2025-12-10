// src/ProductForm.jsx
import { useState } from "react";
import { createProduct } from "./api";

export default function ProductForm() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [msg, setMsg] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setMsg("");

    try {
      const newProduct = {
        // a backend DTO-d szerint: valószínűleg Name, Price
        name: name,
        price: parseFloat(price),
      };

      const result = await createProduct(newProduct);
      console.log("Létrehozva:", result);
      setMsg("Sikeresen mentve.");
    } catch (err) {
      console.error(err);
      setMsg("Hiba mentéskor: " + err.message);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Új termék</h2>

      <div>
        <input
          placeholder="Név"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div>
        <input
          type="number"
          step="0.01"
          placeholder="Ár"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
      </div>

      <button type="submit">Hozzáadás</button>

      {msg && <p>{msg}</p>}
    </form>
  );
}
