import { useState, useEffect, useReducer } from 'react';
import { productFiltersReducer, initialFilterState } from '../../../reducer/productFiltersReducer';

import type { Product, FilterOptions } from '../../../types';
import { ProductCard } from './ProductCard';
import { SearchBar } from '../../shared/SearchBar';
import { FilterBar } from './FilterBar';
import { PageLayout } from '../../../app/PageLayout';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { fetchProducts } from '../../../store/productSlice';
import { addToCart, updateQuantity } from '../../../store/cartSlice';
import './ProductListingContainer.css';

export const ProductListingContainer = () => {
  const dispatch = useAppDispatch();
  const { products, loading, error } = useAppSelector((state) => state.products);
  const cartState = useAppSelector((state) => state.cart);

  const [searchQuery, setSearchQuery] = useState('');


  const [filters, dispatchFilters] = useReducer(productFiltersReducer, initialFilterState);

  const handleFilterChange = (next: FilterOptions) => {
    if (next.category !== filters.category) {
      dispatchFilters({ type: 'SET_CATEGORY', category: next.category });
    }
    if (next.inStockOnly !== filters.inStockOnly) {
      dispatchFilters({ type: 'SET_IN_STOCK_ONLY', inStockOnly: next.inStockOnly });
    }
    if (next.sortBy !== filters.sortBy) {
      dispatchFilters({ type: 'SET_SORT_BY', sortBy: next.sortBy });
    }
  };

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const filteredProducts = products
    .filter(product => {
      if (searchQuery && !product.name.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false;
      }

      if (filters.category !== 'All' && product.category !== filters.category) {
        return false;
      }

      if (filters.inStockOnly && !product.inStock) {
        return false;
      }

      return true;
    })
    .sort((a, b) => {
      switch (filters.sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        default:
          return 0;
      }
    });

  const categories = Array.from(new Set(products.map(p => p.category)));

  const handleAddToCart = (product: Product) => {
    dispatch(addToCart(product));
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    dispatch(updateQuantity({ productId, quantity }));
  };

  const getProductQuantity = (productId: string): number => {
    const cartItem = cartState.items.find(item => item.product.id === productId);
    return cartItem ? cartItem.quantity : 0;
  };

  if (loading) {
    return (
      <PageLayout>
        <div className="loading">Loading products...</div>
      </PageLayout>
    );
  }

  if (error) {
    return (
      <PageLayout>
        <div className="error-container">
          <h2>Error Loading Products</h2>
          <p>{error}</p>
          <button onClick={() => dispatch(fetchProducts())}>Retry</button>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout className="product-listing-container">
      <div className="controls-section">
        <SearchBar onSearch={setSearchQuery} />
        <FilterBar 
          filters={filters} 
          onFilterChange={handleFilterChange}
          categories={categories}
        />
      </div>

      {filteredProducts.length === 0 ? (
        <div className="no-products">
          <p>No products found matching your criteria.</p>
        </div>
      ) : (
        <div className="products-grid">
          {filteredProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              quantity={getProductQuantity(product.id)}
              onAddToCart={handleAddToCart}
              onUpdateQuantity={handleUpdateQuantity}
            />
          ))}
        </div>
      )}
    </PageLayout>
  );
};
