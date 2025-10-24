import React, { useState } from 'react';

const Cart = () => {
  const [cartItems] = useState([]); // simulación de carrito

return (
    <div style={{ padding: '20px' }}>
    <h2>Carrito</h2>
    {cartItems.length === 0 ? (
        <p>Tu carrito está vacío.</p>
    ) : (
        <ul>
        {cartItems.map((item) => (
            <li key={item.id}>{item.title} - ${item.price}</li>
        ))}
        </ul>
    )}
    </div>
);
};

export default Cart;
