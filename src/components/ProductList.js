import React from 'react';
import './ProductList.css';
import ProductCard from './ProductCard';

const ProductList = ({ products, addToCart }) => {
    return (
        <div className="product-list">
            <div className="product-grid">
                {products.length > 0 ? (
                    products.map(product => (
                        <ProductCard 
                            key={product.id}
                            product={product}
                            addToCart={addToCart}
                        />
                    ))
                ) : (
                    <div className="no-products">
                        <h3>No products found</h3>
                        <p>Try adjusting your search or filter</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProductList;