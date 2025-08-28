'use client';

import { useState, useEffect, useCallback } from 'react';
import { FavoriteCountry } from '@/types';

const FAVORITES_KEY = 'global-finder-favorites';

export function useFavorites() {
  const [favorites, setFavorites] = useState<FavoriteCountry[]>([]);
  const [loading, setLoading] = useState(true);

  // Load favorites from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(FAVORITES_KEY);
      if (stored) {
        setFavorites(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Error loading favorites:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  // Save favorites to localStorage whenever favorites change
  useEffect(() => {
    if (!loading) {
      try {
        localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
      } catch (error) {
        console.error('Error saving favorites:', error);
      }
    }
  }, [favorites, loading]);

  const addFavorite = useCallback((country: { code: string; name: string; flag: string }) => {
    setFavorites(prev => {
      // Check if already exists
      if (prev.some(fav => fav.code === country.code)) {
        return prev;
      }
      
      const newFavorite: FavoriteCountry = {
        code: country.code,
        name: country.name,
        flag: country.flag,
        addedAt: new Date().toISOString()
      };
      
      return [...prev, newFavorite];
    });
  }, []);

  const removeFavorite = useCallback((code: string) => {
    setFavorites(prev => prev.filter(fav => fav.code !== code));
  }, []);

  const isFavorite = useCallback((code: string) => {
    return favorites.some(fav => fav.code === code);
  }, [favorites]);

  const toggleFavorite = useCallback((country: { code: string; name: string; flag: string }) => {
    if (isFavorite(country.code)) {
      removeFavorite(country.code);
    } else {
      addFavorite(country);
    }
  }, [isFavorite, addFavorite, removeFavorite]);

  const clearFavorites = useCallback(() => {
    setFavorites([]);
  }, []);

  return {
    favorites,
    loading,
    addFavorite,
    removeFavorite,
    isFavorite,
    toggleFavorite,
    clearFavorites,
    count: favorites.length
  };
}

