import { useState } from 'react';
import type { ChangeEvent } from 'react';
import './SearchBar.css';
import { FiX } from 'react-icons/fi';

interface SearchBarProps {
  onSearch: (query: string) => void;
}

export const SearchBar = ({ onSearch }: SearchBarProps) => {
  const [searchQuery, setSearchQuery] = useState('');

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);
    onSearch(value);
  };

  const handleClear = () => {
    setSearchQuery('');
    onSearch('');
  };

  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search products..."
        value={searchQuery}
        onChange={handleChange}
        className="search-input"
      />
      {searchQuery && (
        <button onClick={handleClear} className="clear-btn" aria-label="Clear search">
          <FiX />
        </button>
      )}
    </div>
  );
};
