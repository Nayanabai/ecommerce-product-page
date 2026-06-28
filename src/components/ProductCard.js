import React from 'react';
import './ProductCard.css';

const ProductCard = ({ product, addToCart }) => {
    const { name, price, image, category, description } = product;

    const handleAddToCart = () => {
        addToCart(product);
    };

    return (
        <div className="product-card">
            <div className="product-image">
                <img src={image} alt={name} />
                <span className="category-badge">{category}</span>
                <button 
                    className="image-add-to-cart-btn"
                    onClick={handleAddToCart}
                >
                    Add to Cart
                </button>
            </div>
            <div className="product-info">
                <h3 className="product-name">{name}</h3>
                <p className="product-description">{description}</p>
                <div className="product-bottom">
                    <span className="product-price">${price.toFixed(2)}</span>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;