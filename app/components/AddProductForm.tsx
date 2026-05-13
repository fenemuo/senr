'use client';

import { FormEvent, useState } from 'react';

interface AddProductFormProps {
  onNewProduct?: (product: Product) => void;
}

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
}

export default function AddProductForm({ onNewProduct }: AddProductFormProps) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Smartphone');
  const [price, setPrice] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(null);
    const parsedPrice = Number(price);

    if (!name.trim() || !category.trim() || Number.isNaN(parsedPrice) || parsedPrice <= 0) {
      setMessage('Please enter valid name, category, and price.');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name.trim(), category: category.trim(), price: parsedPrice }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData?.message || 'Failed to add product.');
      }

      const newProduct = await response.json();
      setName('');
      setCategory('Smartphone');
      setPrice('');
      setMessage('Product added successfully.');
      onNewProduct?.(newProduct);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'An error occurred.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="max-w-xl mx-auto p-4 border rounded border-slate-300 bg-slate-50 shadow-sm">
      <h2 className="text-xl font-semibold mb-4">Add a New Product</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700">Name</label>
          <input
            type="text"
            value={name}
            onChange={event => setName(event.target.value)}
            className="mt-1 block w-full rounded border px-3 py-2 focus:border-cyan-500 focus:ring-cyan-500"
            placeholder="Enter product name"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700">Category</label>
          <select
            value={category}
            onChange={event => setCategory(event.target.value)}
            className="mt-1 block w-full rounded border px-3 py-2 focus:border-cyan-500 focus:ring-cyan-500"
          >
            <option value="Smartphone">Smartphone</option>
            <option value="Tablet">Tablet</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700">Price</label>
          <input
            type="number"
            value={price}
            onChange={event => setPrice(event.target.value)}
            className="mt-1 block w-full rounded border px-3 py-2 focus:border-cyan-500 focus:ring-cyan-500"
            placeholder="Enter price"
            min="0"
            step="0.01"
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center rounded bg-cyan-900 px-4 py-2 text-white hover:bg-cyan-800 disabled:opacity-50"
        >
          {loading ? 'Adding...' : 'Add Product'}
        </button>
      </form>

      {message ? <p className="mt-3 text-sm text-slate-700">{message}</p> : null}
    </section>
  );
}
