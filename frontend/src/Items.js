import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Items() {
  const [items, setItems] = useState([]);
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('');
  const navigate = useNavigate();

  const fetchItems = async () => {
    let url = 'http://localhost:4000/api/items?';
    if (price) url += `price=${price}&`;
    if (category) url += `category=${category}`;
    const res = await fetch(url);
    setItems(await res.json());
  };

  useEffect(() => { fetchItems(); }, [price, category]);

  const addToCart = async (itemId) => {
    const token = localStorage.getItem('token');
    if (!token) return navigate('/login');
    await fetch('http://localhost:4000/api/cart/add', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + token
      },
      body: JSON.stringify({ itemId })
    });
    alert('Added to cart');
  };

  return (
    <div>
      <h2>Items</h2>
      <div>
        <input placeholder="Max Price" value={price} onChange={e => setPrice(e.target.value)} />
        <input placeholder="Category" value={category} onChange={e => setCategory(e.target.value)} />
      </div>
      <ul>
        {items.map(item => (
          <li key={item.id}>
            {item.name} - ${item.price} - {item.category}
            <button onClick={() => addToCart(item.id)}>Add to Cart</button>
          </li>
        ))}
      </ul>
      <button onClick={() => navigate('/cart')}>Go to Cart</button>
    </div>
  );
}
