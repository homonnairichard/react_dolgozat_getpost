// src/api.jsx

const BASE_URL = "http://localhost:5198/api/Products";  // <-- EZ A JÓ

export async function getProducts() {
  const res = await fetch(BASE_URL);
  if (!res.ok) {
    throw new Error("Hiba a termékek lekérésekor: " + res.status);
  }
  return res.json();
}

export async function createProduct(product) {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(product),
  });

  if (!res.ok) {
    throw new Error("Hiba a termék létrehozásakor: " + res.status);
  }

  return res.json();
}
