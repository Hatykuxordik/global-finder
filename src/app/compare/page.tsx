'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { 
  Plus, 
  X, 
  Users, 
  Globe, 
  DollarSign, 
  MapPin, 
  Clock,
  Languages,
  BarChart3,
  ArrowUpDown
} from 'lucide-react';
import SearchBar from '@/components/ui/SearchBar';
import { Button } from '@/components/ui/Button';
import { useCountrySearch } from '@/hooks/useCountries';
import { currencyApi, countriesApi } from '@/lib/api';
import { Country, CurrencyRate } from '@/types';

interface ComparisonCountry extends Country {
  exchangeRate?: number;
}

function ComparePageContent() {
  const searchParams = useSearchParams();
  const [countries, setCountries] = useState<ComparisonCountry[]>([]);
  const [exchangeRates, setExchangeRates] = useState<CurrencyRate | null>(null);
  const [loading, setLoading] = useState(false);
  const { suggestions, searchCountries } = useCountrySearch();
  const [currencyConverter, setCurrencyConverter] = useState({
    amount: 100,
    fromCountry: 0,
    toCountry: 1,
    result: null as number | null
  });

  // Load countries from URL params on mount
  useEffect(() => {
    const countriesParam = searchParams.get('countries');
    if (countriesParam) {
      const countryNames = countriesParam.split(',').map(name => decodeURIComponent(name));
      loadCountriesFromNames(countryNames);
    }
  }, [searchParams]);

  // Load exchange rates when countries change
  useEffect(() => {
    if (countries.length > 0) {
      loadExchangeRates();
    }
  }, [countries]);

  const loadCountriesFromNames = async (names: string[]) => {
    setLoading(true);
    try {
      const countryPromises = names.map(name => countriesApi.getCountryByName(name));
      const countryResults = await Promise.all(countryPromises);
      const validCountries = countryResults.filter(country => country !== null) as Country[];
      setCountries(validCountries);
    } catch (error) {
      console.error('Error loading countries:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadExchangeRates = async () => {
    try {
      const rates = await currencyApi.getExchangeRates('USD');
      setExchangeRates(rates);
    } catch (error) {
      console.error('Error loading exchange rates:', error);
    }
  };

  const addCountry = (country: Country) => {
    if (countries.length >= 4) {
      alert('You can compare up to 4 countries at once.');
      return;
    }
    
    if (countries.some(c => c.cca3 === country.cca3)) {
      alert('This country is already in the comparison.');
      return;
    }
    
    setCountries([...countries, country]);
  };

  const removeCountry = (index: number) => {
    setCountries(countries.filter((_, i) => i !== index));
  };

  const convertCurrency = async () => {
    if (countries.length < 2 || currencyConverter.fromCountry >= countries.length || currencyConverter.toCountry >= countries.length) {
      return;
    }

    const fromCountry = countries[currencyConverter.fromCountry];
    const toCountry = countries[currencyConverter.toCountry];
    
    const fromCurrency = fromCountry.currencies ? Object.keys(fromCountry.currencies)[0] : 'USD';
    const toCurrency = toCountry.currencies ? Object.keys(toCountry.currencies)[0] : 'USD';

    try {
      const result = await currencyApi.convertCurrency(currencyConverter.amount, fromCurrency, toCurrency);
      setCurrencyConverter(prev => ({ ...prev, result }));
    } catch (error) {
      console.error('Error converting currency:', error);
    }
  };

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat().format(num);
  };

  const getComparisonMetrics = () => {
    if (countries.length === 0) return [];
    
    return [
      {
        label: 'Population',
        icon: Users,
        getValue: (country: Country) => country.population,
        format: (value: number) => formatNumber(value),
        color: 'blue'
      },
      {
        label: 'Area (km²)',
        icon: Globe,
        getValue: (country: Country) => country.area,
        format: (value: number) => formatNumber(value),
        color: 'green'
      },
      {
        label: 'Population Density',
        icon: BarChart3,
        getValue: (country: Country) => Math.round(country.population / country.area),
        format: (value: number) => `${value}/km²`,
        color: 'purple'
      },
      {
        label: 'Languages',
        icon: Languages,
        getValue: (country: Country) => country.languages ? Object.keys(country.languages).length : 0,
        format: (value: number) => `${value} languages`,
        color: 'yellow'
      },
      {
        label: 'Timezones',
        icon: Clock,
        getValue: (country: Country) => country.timezones?.length || 0,
        format: (value: number) => `${value} zones`,
        color: 'indigo'
      }
    ];
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-indigo-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center mb-4">
            <ArrowUpDown className="text-blue-600 mr-3" size={32} />
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
              Compare <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Countries</span>
            </h1>
          </div>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Compare detailed metrics between countries. Analyze population, economy, geography, and more side by side.
          </p>
        </motion.div>

        {/* Add Country Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 mb-8"
        >
          <div className="flex items-center mb-4">
            <Plus className="text-blue-600 mr-3" size={24} />
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              Add Countries to Compare
            </h2>
            <span className="ml-auto text-sm text-gray-500 dark:text-gray-400">
              {countries.length}/4 countries
            </span>
          </div>
          
          <SearchBar
            placeholder="Search for a country to add..."
            onSearch={searchCountries}
            onSelect={addCountry}
            suggestions={suggestions}
            className="w-full max-w-2xl mx-auto"
          />
        </motion.div>

        {/* Selected Countries */}
        {countries.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 mb-8"
          >
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Selected Countries
            </h3>
            <div className="flex flex-wrap gap-3">
              {countries.map((country, index) => (
                <div
                  key={country.cca3}
                  className="flex items-center bg-blue-100 dark:bg-blue-900 rounded-lg px-3 py-2"
                >
                  <img
                    src={country.flags.png}
                    alt={`${country.name.common} flag`}
                    className="w-6 h-4 object-cover rounded mr-2"
                  />
                  <span className="text-blue-800 dark:text-blue-200 font-medium">
                    {country.name.common}
                  </span>
                  <button
                    onClick={() => removeCountry(index)}
                    className="ml-2 text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-200"
                  >
                    <X size={16} />
                  </button>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Comparison Table */}
        {countries.length >= 2 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden mb-8"
          >
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                Detailed Comparison
              </h3>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 dark:bg-gray-700">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      Metric
                    </th>
                    {countries.map((country) => (
                      <th key={country.cca3} className="px-6 py-3 text-center text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                        <div className="flex flex-col items-center">
                          <img
                            src={country.flags.png}
                            alt={`${country.name.common} flag`}
                            className="w-8 h-6 object-cover rounded mb-1"
                          />
                          <span>{country.name.common}</span>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                  {getComparisonMetrics().map((metric) => {
                    const Icon = metric.icon;
                    return (
                      <tr key={metric.label}>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <Icon className={`text-${metric.color}-600 mr-2`} size={20} />
                            <span className="text-sm font-medium text-gray-900 dark:text-white">
                              {metric.label}
                            </span>
                          </div>
                        </td>
                        {countries.map((country) => (
                          <td key={country.cca3} className="px-6 py-4 whitespace-nowrap text-center">
                            <span className="text-sm text-gray-900 dark:text-white">
                              {metric.format(metric.getValue(country))}
                            </span>
                          </td>
                        ))}
                      </tr>
                    );
                  })}
                  
                  {/* Basic Info Rows */}
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <MapPin className="text-red-600 mr-2" size={20} />
                        <span className="text-sm font-medium text-gray-900 dark:text-white">
                          Capital
                        </span>
                      </div>
                    </td>
                    {countries.map((country) => (
                      <td key={country.cca3} className="px-6 py-4 whitespace-nowrap text-center">
                        <span className="text-sm text-gray-900 dark:text-white">
                          {country.capital?.[0] || 'N/A'}
                        </span>
                      </td>
                    ))}
                  </tr>
                  
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <DollarSign className="text-green-600 mr-2" size={20} />
                        <span className="text-sm font-medium text-gray-900 dark:text-white">
                          Currency
                        </span>
                      </div>
                    </td>
                    {countries.map((country) => (
                      <td key={country.cca3} className="px-6 py-4 whitespace-nowrap text-center">
                        <span className="text-sm text-gray-900 dark:text-white">
                          {country.currencies ? 
                            Object.values(country.currencies)[0]?.name || 'N/A' : 'N/A'}
                        </span>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </motion.div>
        )}

        {/* Currency Converter */}
        {countries.length >= 2 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6"
          >
            <div className="flex items-center mb-6">
              <DollarSign className="text-green-600 mr-3" size={24} />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                Currency Converter
              </h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Amount
                </label>
                <input
                  type="number"
                  value={currencyConverter.amount}
                  onChange={(e) => setCurrencyConverter(prev => ({ ...prev, amount: Number(e.target.value) }))}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  From
                </label>
                <select
                  value={currencyConverter.fromCountry}
                  onChange={(e) => setCurrencyConverter(prev => ({ ...prev, fromCountry: Number(e.target.value) }))}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                >
                  {countries.map((country, index) => (
                    <option key={country.cca3} value={index}>
                      {country.name.common}
                    </option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  To
                </label>
                <select
                  value={currencyConverter.toCountry}
                  onChange={(e) => setCurrencyConverter(prev => ({ ...prev, toCountry: Number(e.target.value) }))}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                >
                  {countries.map((country, index) => (
                    <option key={country.cca3} value={index}>
                      {country.name.common}
                    </option>
                  ))}
                </select>
              </div>
              
              <Button onClick={convertCurrency}>
                Convert
              </Button>
            </div>
            
            {currencyConverter.result !== null && (
              <div className="mt-4 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <p className="text-lg font-semibold text-green-800 dark:text-green-200">
                  {currencyConverter.amount} {countries[currencyConverter.fromCountry]?.currencies ? 
                    Object.keys(countries[currencyConverter.fromCountry].currencies!)[0] : 'USD'} = {' '}
                  {currencyConverter.result?.toFixed(2)} {countries[currencyConverter.toCountry]?.currencies ? 
                    Object.keys(countries[currencyConverter.toCountry].currencies!)[0] : 'USD'}
                </p>
              </div>
            )}
          </motion.div>
        )}

        {/* Empty State */}
        {countries.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-center py-16"
          >
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-12 max-w-md mx-auto">
              <ArrowUpDown className="mx-auto text-gray-400 mb-6" size={64} />
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Start Comparing
              </h2>
              <p className="text-gray-600 dark:text-gray-300">
                Add at least 2 countries to see a detailed comparison of their metrics, currencies, and more.
              </p>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}


export default function ComparePage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto"></div>
        <p className="mt-4 text-gray-600">Loading...</p>
      </div>
    </div>}>
      <ComparePageContent />
    </Suspense>
  );
}

