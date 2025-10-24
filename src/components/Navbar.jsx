import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
return (
    <nav style={{ padding: '15px', background: '#333', color: 'white' }}>
    <Link to="/" style={{ margin: '0 15px', color: 'white', textDecoration: 'none' }}>Inicio</Link>
    <Link to="/cart" style={{ margin: '0 15px', color: 'white', textDecoration: 'none' }}>Carrito</Link>
    </nav>
);
};

export default Navbar;
