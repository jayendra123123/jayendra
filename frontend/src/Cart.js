import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Cart() {
  const [cart, setCart] = useState([]);
  const [items, setItems] = useState([]);
  const navigate = useNavigate();

  const fetchCart = async () => {
    const token = localStorage.getItem('token');
    if (!token) return navigate('/login');
    const res = await fetch('http://localhost:4000/api/cart', {
      headers: { 'Authorization': 'Bearer ' + token }
    });
    setCart(await res.json());
  };

  const fetchItems = async () => {
    const res = await fetch('http://localhost:4000/api/items');
    setItems(await res.json());
  };

  useEffect(() => {
    fetchCart();
    fetchItems();
  }, []);

  const removeFromCart = async (itemId) => {
    const token = localStorage.getItem('token');
    await fetch('http://localhost:4000/api/cart/remove', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + token
      },
      body: JSON.stringify({ itemId })
    });
    fetchCart();
  };

  return (
    <div>
      <h2>Cart</h2>
      <ul>
        {cart.map(id => {
          const item = items.find(i => i.id === id);
          return item ? (
            <li key={id}>
              {item.name} - ${item.price} - {item.category}
              <button onClick={() => removeFromCart(id)}>Remove</button>
            </li>
          ) : null;
        })}
      </ul>
      <button onClick={() => navigate('/items')}>Back to Items</button>
    </div>
  );
}
