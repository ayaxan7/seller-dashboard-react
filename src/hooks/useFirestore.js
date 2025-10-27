import { useState, useEffect } from 'react';
import { collection, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase';

/**
 * Custom hook to subscribe to Firestore products collection
 * Listens for real-time updates and manages vendor information
 */
export function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [vendorMap, setVendorMap] = useState(new Map());

  useEffect(() => {
    if (!db) {
      setError('Firestore not initialized');
      setLoading(false);
      return;
    }

    setLoading(true);
    const productsRef = collection(db, 'products');

    const unsubscribe = onSnapshot(
      productsRef,
      (snapshot) => {
        const productsList = [];
        const newVendorMap = new Map();

        snapshot.forEach((doc) => {
          const data = doc.data();
          const product = {
            id: doc.id,
            name: data.name || '',
            price: data.price || 0,
            description: data.description || '',
            imageUrl: data.imageUrl || '',
            vendorId: data.vendorId || '',
            email: data.email || ''
          };

          productsList.push(product);

          // Store email in vendorMap for reference
          if (product.vendorId && product.email) {
            newVendorMap.set(product.vendorId, product.email);
          }
        });

        setProducts(productsList);
        setVendorMap(newVendorMap);
        setLoading(false);
        setError(null);
      },
      (err) => {
        console.error('Error fetching products:', err);
        setError('Failed to load products. Please check your connection.');
        setLoading(false);
      }
    );

    // Cleanup subscription on unmount
    return () => unsubscribe();
  }, []);

  return { products, loading, error, vendorMap };
}

/**
 * Custom hook to subscribe to vendor profiles collection
 * Optional: used to get vendor contact information
 */
export function useVendorProfiles() {
  const [vendorProfiles, setVendorProfiles] = useState(new Map());

  useEffect(() => {
    if (!db) return;

    const vendorsRef = collection(db, 'vendors');

    const unsubscribe = onSnapshot(
      vendorsRef,
      (snapshot) => {
        const profiles = new Map();
        snapshot.forEach((doc) => {
          const data = doc.data();
          if (data.email) {
            profiles.set(doc.id, data.email);
          }
        });
        setVendorProfiles(profiles);
      },
      (err) => {
        console.warn('Error fetching vendor profiles:', err);
      }
    );

    return () => unsubscribe();
  }, []);

  return vendorProfiles;
}

/**
 * Custom hook to subscribe to user profiles collection
 * Optional: used to get user email addresses
 */
export function useUserProfiles() {
  const [userProfiles, setUserProfiles] = useState(new Map());

  useEffect(() => {
    if (!db) return;

    const usersRef = collection(db, 'users');

    const unsubscribe = onSnapshot(
      usersRef,
      (snapshot) => {
        const profiles = new Map();
        snapshot.forEach((doc) => {
          const data = doc.data();
          if (data.email) {
            profiles.set(doc.id, data.email);
          }
        });
        setUserProfiles(profiles);
      },
      (err) => {
        console.error('Error fetching user profiles:', err);
      }
    );

    return () => unsubscribe();
  }, []);

  return userProfiles;
}
