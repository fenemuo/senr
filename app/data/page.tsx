'use client';

import { useEffect, useState } from 'react';
import Loading from '../loading';
import AddProductForm from '../components/AddProductForm';

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
}

export default function DataPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching products:', error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="space-y-8 py-8">
      <div className="max-w-5xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-4">Products</h1>
        <AddProductForm onNewProduct={product => setProducts(current => [product, ...current])} />
      </div>

      <main className="grid grid-cols-1 md:grid-cols-3 gap-4 w-4/5 mx-auto">
        {products.map(product => (
          <section key={product.id} className="border-4 p-4 rounded border-cyan-900 text-center bg-white shadow-sm">
            <h2 className="text-xl font-semibold mb-2">{product.name}</h2>
            <p className="text-slate-600 mb-1">{product.category}</p>
            <p className="text-cyan-900 font-bold">&#8358;{product.price.toFixed(2)}</p>
          </section>
        ))}
      </main>
    </div>
  );
}