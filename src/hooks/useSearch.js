import { useState, useEffect } from 'react';

/**
 * Custom hook for search functionality with debouncing
 * @param {Array} items - Array of items to search
 * @param {number} delay - Debounce delay in milliseconds
 * @returns {Object} - { searchTerm, setSearchTerm, filteredItems }
 */
export function useSearch(items, delay = 300) {
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedTerm, setDebouncedTerm] = useState('');
  const [filteredItems, setFilteredItems] = useState(items);

  // Debounce the search term
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedTerm(searchTerm);
    }, delay);

    return () => clearTimeout(timer);
  }, [searchTerm, delay]);

  // Filter items based on debounced search term
  useEffect(() => {
    if (!debouncedTerm) {
      setFilteredItems(items);
      return;
    }

    const term = debouncedTerm.toLowerCase().trim();
    const filtered = items.filter((item) => {
      const matchName = (item.name || '').toLowerCase().includes(term);
      const matchEmail = (item.email || '').toLowerCase().includes(term);
      const matchVendorId = (item.vendorId || '').toLowerCase().includes(term);
      return matchName || matchEmail || matchVendorId;
    });

    setFilteredItems(filtered);
  }, [debouncedTerm, items]);

  return {
    searchTerm,
    setSearchTerm,
    filteredItems
  };
}
