import type { FilterOptions } from '../../../types';
import { Select } from '../../shared/Select';
import './FilterBar.css';

interface FilterBarProps {
  filters: FilterOptions;
  onFilterChange: (filters: FilterOptions) => void;
  categories: string[];
}

export const FilterBar = ({ filters, onFilterChange, categories }: FilterBarProps) => {
  const handleCategoryChange = (category: string) => {
    onFilterChange({ ...filters, category });
  };

  const handleInStockToggle = () => {
    onFilterChange({ ...filters, inStockOnly: !filters.inStockOnly });
  };

  const handleSortChange = (sortBy: FilterOptions['sortBy']) => {
    onFilterChange({ ...filters, sortBy });
  };

  return (
    <div className="filter-bar">
      <Select
        label="Category:"
        value={filters.category}
        onChange={handleCategoryChange}
        options={[
          { value: 'All', label: 'All Categories' },
          ...categories.map(cat => ({ value: cat, label: cat }))
        ]}
      />

      <div className="filter-group">
        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={filters.inStockOnly}
            onChange={handleInStockToggle}
          />
          <span>In Stock Only</span>
        </label>
      </div>

      <Select
        label="Sort By:"
        value={filters.sortBy}
        onChange={(value) => handleSortChange(value as FilterOptions['sortBy'])}
        options={[
          { value: 'name', label: 'Name' },
          { value: 'price-low', label: 'Price: Low to High' },
          { value: 'price-high', label: 'Price: High to Low' }
        ]}
      />
    </div>
  );
};
