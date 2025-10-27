import React, { useState } from 'react';
import './App.css';
import Header from './components/Header';
import ProductContainer from './components/ProductContainer';
import Toast from './components/Toast';
import { useProducts, useVendorProfiles, useUserProfiles } from './hooks/useFirestore';
import { useSearch } from './hooks/useSearch';

function App() {
  const { products, loading, error } = useProducts();
  const vendorProfiles = useVendorProfiles();
  const userProfiles = useUserProfiles();
  const { searchTerm, setSearchTerm, filteredItems } = useSearch(products);
  const [toast, setToast] = useState({ message: '', type: 'info' });

  const showToast = (message, type = 'info') => {
    setToast({ message, type });
  };

  const clearToast = () => {
    setToast({ message: '', type: 'info' });
  };

  const handleRefresh = () => {
    showToast('Refreshing products…', 'info');
    setTimeout(() => {
      clearToast();
    }, 1500);
  };

  const handleSearchChange = (value) => {
    setSearchTerm(value);
  };

  return (
    <div className="app">
      <Header
        searchTerm={searchTerm}
        onSearchChange={handleSearchChange}
        onRefresh={handleRefresh}
      />
      <main>
        <ProductContainer
          products={filteredItems}
          loading={loading}
          error={error}
        />
      </main>
      <Toast
        message={toast.message}
        type={toast.type}
        onClose={clearToast}
      />
    </div>
  );
}

export default App;
