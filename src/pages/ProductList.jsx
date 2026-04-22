import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Filter, ChevronDown, Search } from 'lucide-react';
import { products, categories } from '../data/products';
import ProductCard from '../components/ui/ProductCard';
import './ProductList.css';

const ProductList = () => {
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [sortOption, setSortOption] = useState('featured');
  const [activeCategory, setActiveCategory] = useState('All');
  
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const categoryParam = params.get('category');
    const searchParam = params.get('search');
    
    let result = [...products];

    // Filter by category
    if (categoryParam && categories.includes(categoryParam) && categoryParam !== 'All') {
      setActiveCategory(categoryParam);
      result = result.filter(p => p.category === categoryParam);
    } else {
      setActiveCategory('All');
    }

    // Filter by search
    if (searchParam) {
      const q = searchParam.toLowerCase();
      result = result.filter(p => 
        p.name.toLowerCase().includes(q) || 
        p.description.toLowerCase().includes(q)
      );
    }

    // Sort
    switch (sortOption) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'featured':
      default:
        result.sort((a, b) => (a.featured === b.featured ? 0 : a.featured ? -1 : 1));
        break;
    }

    setFilteredProducts(result);
  }, [location.search, sortOption]);

  const handleCategoryChange = (category) => {
    const params = new URLSearchParams(location.search);
    if (category === 'All') {
      params.delete('category');
    } else {
      params.set('category', category);
    }
    navigate(`/products?${params.toString()}`);
  };

  const handleClearSearch = () => {
    const params = new URLSearchParams(location.search);
    params.delete('search');
    navigate(`/products?${params.toString()}`);
  };

  const searchQuery = new URLSearchParams(location.search).get('search');

  return (
    <div className="product-list-page container">
      {/* Page Header */}
      <header className="page-header">
        <h1 className="page-title">
          {searchQuery ? `Search Results for "${searchQuery}"` : 
           activeCategory !== 'All' ? activeCategory : 'All Products'}
        </h1>
        <p className="text-muted">
          Showing {filteredProducts.length} product{filteredProducts.length !== 1 && 's'}
        </p>
      </header>

      {searchQuery && (
        <button className="clear-search-btn" onClick={handleClearSearch}>
          Clear Search &times;
        </button>
      )}

      <div className="shop-layout">
        {/* Sidebar Filters */}
        <aside className="shop-sidebar">
          <div className="filter-group">
            <h3 className="filter-title">Categories</h3>
            <ul className="category-list">
              {categories.map(category => (
                <li key={category}>
                  <button 
                    className={`category-btn ${activeCategory === category ? 'active' : ''}`}
                    onClick={() => handleCategoryChange(category)}
                  >
                    {category}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Main Content */}
        <main className="shop-main">
          {/* Top Bar / Sorting */}
          <div className="shop-topbar">
            <div className="mobile-filter-btn">
              <Filter size={20} />
              <span>Filters</span>
            </div>
            
            <div className="sort-control">
              <label htmlFor="sort">Sort By:</label>
              <div className="select-wrapper">
                <select 
                  id="sort" 
                  value={sortOption} 
                  onChange={(e) => setSortOption(e.target.value)}
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </select>
                <ChevronDown size={16} className="select-icon" />
              </div>
            </div>
          </div>

          {/* Product Grid */}
          {filteredProducts.length > 0 ? (
            <div className="products-grid">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <Search size={48} className="empty-icon" />
              <h3>No products found</h3>
              <p className="text-muted">Try adjusting your filters or search query.</p>
              <button 
                className="btn btn-primary" 
                style={{ marginTop: '1rem' }}
                onClick={() => navigate('/products')}
              >
                Clear All Filters
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default ProductList;
