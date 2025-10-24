import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const ProductList = () => {
const [products, setProducts] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);

useEffect(() => {
    fetch('https://fakestoreapi.com/products')
    .then((res) => res.json())
    .then((data) => {
        setProducts(data);
        setLoading(false);
    })
    .catch(() => {
        setError('Error al cargar productos');
        setLoading(false);
    });
}, []);

if (loading) return <p>Cargando productos...</p>;
if (error) return <p>{error}</p>;

return (
    <div style={{
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '20px',
    padding: '20px'
    }}>
    {products.map((product) => (
        <div key={product.id} style={{
        border: '1px solid #ccc',
        borderRadius: '8px',
        padding: '10px',
        background: '#fff'
        }}>
        <img src={product.image} alt={product.title} style={{ width: '100px', height: '100px' }} />
        <h3>{product.title}</h3>
        <p>${product.price}</p>
        <Link to={`/product/${product.id}`}>Ver detalle</Link>
        </div>
    ))}
    </div>
);
};

export default ProductList;
