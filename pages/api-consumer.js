import { useState, useEffect } from 'react';

export default function ApiConsumer() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://fakestoreapi.com/products') // Public API 
      .then(res => res.json())
      .then(data => {
        setItems(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading data...</p>; // Loading state 

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold mb-4">Fake Store Products</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {items.map(item => (
          <div key={item.id} className="border p-4 rounded shadow">
            <h2 className="font-bold">{item.title}</h2>
            <p>${item.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
