import React from 'react';
import './Header.css';
import { FaShoppingCart } from 'react-icons/fa';

const Header = ({ cartCount, toggleCart }) => {
    return (
        <header className="header">
            <div className="header-container">
                <div className="logo">
                    <h1>🛍️ ShopHub</h1>
                </div>
                <div className="header-actions">
                    <button className="cart-btn" onClick={toggleCart}>
                        <FaShoppingCart className="cart-icon" />
                        <span className="cart-badge">{cartCount}</span>
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;