import React, { useState } from 'react';
import './App.css';
import Header from './components/Header';
import ProductList from './components/ProductList';
import Filter from './components/Filter';
import SearchBar from './components/SearchBar';
import Cart from './components/Cart';
import { products as initialProducts } from './data/products';

function App() {
    const [products] = useState(initialProducts);
    const [cart, setCart] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [showCart, setShowCart] = useState(false);

    // Get unique categories
    const categories = ['All', ...new Set(products.map(p => p.category))];

    // Add to cart
    const addToCart = (product) => {
        const existingItem = cart.find(item => item.id === product.id);
        if (existingItem) {
            setCart(cart.map(item =>
                item.id === product.id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            ));
        } else {
            setCart([...cart, { ...product, quantity: 1 }]);
        }
    };

    // Remove from cart
    const removeFromCart = (productId) => {
        setCart(cart.filter(item => item.id !== productId));
    };

    // Update quantity
    const updateQuantity = (productId, newQuantity) => {
        if (newQuantity === 0) {
            removeFromCart(productId);
        } else {
            setCart(cart.map(item =>
                item.id === productId
                    ? { ...item, quantity: newQuantity }
                    : item
            ));
        }
    };

    // Filter products
    const filteredProducts = products.filter(product => {
        const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
        const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                             product.category.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    // Get cart count
    const getCartCount = () => {
        return cart.reduce((total, item) => total + item.quantity, 0);
    };

    // Get cart total
    const getCartTotal = () => {
        return cart.reduce((total, item) => total + item.price * item.quantity, 0);
    };

    // Toggle cart
    const toggleCart = () => {
        setShowCart(!showCart);
    };

    return (
        <div className="app">
            <Header 
                cartCount={getCartCount()} 
                toggleCart={toggleCart}
            />
            
            <div className="main-content">
                <div className="sidebar">
                    <SearchBar 
                        searchQuery={searchQuery}
                        setSearchQuery={setSearchQuery}
                    />
                    <Filter 
                        categories={categories}
                        selectedCategory={selectedCategory}
                        setSelectedCategory={setSelectedCategory}
                    />
                </div>
                
                <div className="product-section">
                    <ProductList 
                        products={filteredProducts}
                        addToCart={addToCart}
                    />
                </div>
            </div>

            {showCart && (
                <Cart 
                    cart={cart}
                    removeFromCart={removeFromCart}
                    updateQuantity={updateQuantity}
                    total={getCartTotal()}
                    closeCart={toggleCart}
                />
            )}
        </div>
    );
}

export default App;