'use client';

import { useState, useEffect, useCallback } from 'react';
import { Country } from '@/types';
import { countriesApi } from '@/lib/api';
import { debounce } from '@/lib/utils';

export function useCountries() {
  const [countries, setCountries] = useState<Country[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadAllCountries = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await countriesApi.getAllCountries();
      setCountries(data);
    } catch (err) {
      setError('Failed to load countries');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAllCountries();
  }, [loadAllCountries]);

  return { countries, loading, error, refetch: loadAllCountries };
}

export function useCountrySearch() {
  const [suggestions, setSuggestions] = useState<Country[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const searchCountries = useCallback(
    debounce(async (query: string) => {
      if (query.length < 2) {
        setSuggestions([]);
        return;
      }

      setLoading(true);
      setError(null);
      try {
        const results = await countriesApi.searchCountries(query);
        setSuggestions(results);
      } catch (err) {
        console.error('Search error:', err);
        setError('Failed to search countries');
        setSuggestions([]);
      } finally {
        setLoading(false);
      }
    }, 300),
    []
  );

  return { suggestions, loading, error, searchCountries };
}

export function useCountryDetails(countryName: string | null) {
  const [country, setCountry] = useState<Country | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadCountry = useCallback(async (name: string) => {
    setLoading(true);
    setError(null);
    try {
      const data = await countriesApi.getCountryByName(name);
      setCountry(data);
    } catch (err) {
      setError('Failed to load country details');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (countryName) {
      loadCountry(countryName);
    } else {
      setCountry(null);
    }
  }, [countryName, loadCountry]);

  return { country, loading, error, refetch: () => countryName && loadCountry(countryName) };
}

