import React from 'react';
import './Filter.css';

const Filter = ({ categories, selectedCategory, setSelectedCategory }) => {
    return (
        <div className="filter-container">
            <h3 className="filter-title">Categories</h3>
            <div className="filter-options">
                {categories.map(category => (
                    <button
                        key={category}
                        className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
                        onClick={() => setSelectedCategory(category)}
                    >
                        {category}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default Filter;