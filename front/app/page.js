"use client";

import { useEffect, useState } from "react";

const apiBase = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8080";

async function request(path, options = {}) {
  const hasBody = options.body !== undefined;
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const response = await fetch(`${apiBase}${normalizedPath}`, {
    ...options,
    headers: {
      ...(hasBody ? { "Content-Type": "application/json" } : {}),
      ...(options.headers || {})
    }
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || `Request failed (${response.status})`);
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

export default function Home() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const loadProducts = async () => {
    setLoading(true);
    try {
      const data = await request("/products");
      setProducts(data);
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedPrice = price.trim();
    if (!trimmedName) {
      setError("El nombre es obligatorio.");
      return;
    }
    if (!trimmedPrice) {
      setError("El precio es obligatorio.");
      return;
    }
    const numericPrice = Number(trimmedPrice);
    if (Number.isNaN(numericPrice)) {
      setError("El precio debe ser un numero valido.");
      return;
    }
    if (numericPrice < 0) {
      setError("El precio no puede ser negativo.");
      return;
    }
    setSaving(true);
    try {
      const created = await request("/products", {
        method: "POST",
        body: JSON.stringify({ name: trimmedName, price: numericPrice })
      });
      setProducts((prev) => [created, ...prev]);
      setName("");
      setPrice("");
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const deleteProduct = async (id) => {
    try {
      await request(`/products/${id}`, { method: "DELETE" });
      setProducts((prev) => prev.filter((item) => item.id !== id));
      setError("");
    } catch (err) {
      setError(err.message);
    }
  };

  const formatPrice = (value) => {
    const numeric = typeof value === "number" ? value : Number(value);
    if (!Number.isFinite(numeric)) {
      return String(value ?? "");
    }
    return numeric.toLocaleString("es-CO", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  };

  return (
    <main className="page">
      <section className="card">
        <header>
          <p className="tag">Dockerized application</p>
          <h1>Dockerized application</h1>
        </header>

        <form className="form" onSubmit={handleSubmit}>
          <div className="fields">
            <input
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Nombre del producto"
              aria-label="Nombre del producto"
            />
            <input
              type="number"
              inputMode="decimal"
              min="0"
              step="0.01"
              value={price}
              onChange={(event) => setPrice(event.target.value)}
              placeholder="Precio"
              aria-label="Precio"
            />
          </div>
          <button type="submit" disabled={saving}>
            {saving ? "Guardando..." : "Agregar"}
          </button>
        </form>

        {error && <p className="error">{error}</p>}

        {loading ? (
          <p className="state">Cargando productos...</p>
        ) : products.length === 0 ? (
          <p className="state">No hay productos registrados.</p>
        ) : (
          <ul className="list">
            {products.map((product) => (
              <li key={product.id} className="item">
                <span className="title">{product.name}</span>
                <span className="price">{formatPrice(product.price)}</span>
                <button
                  type="button"
                  className="delete"
                  onClick={() => deleteProduct(product.id)}
                >
                  Eliminar
                </button>
              </li>
            ))}
          </ul>
        )}

        <footer className="footer">
          <span>API base: {apiBase}</span>
        </footer>
      </section>
    </main>
  );
}
