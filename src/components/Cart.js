import React from 'react';
import './Cart.css';
import { FaTimes, FaPlus, FaMinus, FaTrash } from 'react-icons/fa';

const Cart = ({ cart, removeFromCart, updateQuantity, total, closeCart }) => {
    return (
        <div className="cart-overlay" onClick={closeCart}>
            <div className="cart-container" onClick={(e) => e.stopPropagation()}>
                <div className="cart-header">
                    <h2>Shopping Cart</h2>
                    <button className="close-cart" onClick={closeCart}>
                        <FaTimes />
                    </button>
                </div>

                {cart.length === 0 ? (
                    <div className="empty-cart">
                        <p>Your cart is empty</p>
                        <button className="continue-shopping" onClick={closeCart}>
                            Continue Shopping
                        </button>
                    </div>
                ) : (
                    <>
                        <div className="cart-items">
                            {cart.map(item => (
                                <div key={item.id} className="cart-item">
                                    <img src={item.image} alt={item.name} className="cart-item-image" />
                                    <div className="cart-item-details">
                                        <h4>{item.name}</h4>
                                        <p className="cart-item-price">${item.price.toFixed(2)}</p>
                                        <div className="cart-item-actions">
                                            <button 
                                                className="qty-btn"
                                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                            >
                                                <FaMinus />
                                            </button>
                                            <span className="qty-value">{item.quantity}</span>
                                            <button 
                                                className="qty-btn"
                                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                            >
                                                <FaPlus />
                                            </button>
                                            <button 
                                                className="remove-btn"
                                                onClick={() => removeFromCart(item.id)}
                                            >
                                                <FaTrash />
                                            </button>
                                        </div>
                                    </div>
                                    <div className="cart-item-total">
                                        ${(item.price * item.quantity).toFixed(2)}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="cart-footer">
                            <div className="cart-total">
                                <span className="total-label">Total:</span>
                                <span className="total-amount">${total.toFixed(2)}</span>
                            </div>
                            <button className="checkout-btn">
                                Proceed to Checkout
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default Cart;