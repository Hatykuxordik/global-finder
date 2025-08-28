'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Search, Trash2, ExternalLink, Filter } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { useFavorites } from '@/hooks/useFavorites';
import { FavoriteCountry } from '@/types';

export default function FavoritesPage() {
  const { favorites, loading, removeFavorite, clearFavorites } = useFavorites();
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'name' | 'date'>('date');

  const filteredFavorites = favorites
    .filter(country => 
      country.name.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === 'name') {
        return a.name.localeCompare(b.name);
      }
      return new Date(b.addedAt).getTime() - new Date(a.addedAt).getTime();
    });

  const handleRemoveFavorite = (code: string) => {
    removeFavorite(code);
  };

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to remove all favorites? This action cannot be undone.')) {
      clearFavorites();
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-indigo-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-300">Loading favorites...</p>
        </div>
      </div>
    );
  }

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
            <Heart className="text-red-500 mr-3" size={32} />
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
              My <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-pink-600">Favorites</span>
            </h1>
          </div>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Keep track of countries you're interested in. Quick access to detailed information and comparisons.
          </p>
        </motion.div>

        {favorites.length === 0 ? (
          /* Empty State */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center py-16"
          >
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-12 max-w-md mx-auto">
              <Heart className="mx-auto text-gray-400 mb-6" size={64} />
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                No Favorites Yet
              </h2>
              <p className="text-gray-600 dark:text-gray-300 mb-8">
                Start exploring countries and add them to your favorites for quick access!
              </p>
              <Link href="/search">
                <Button size="lg">
                  <Search className="mr-2" size={20} />
                  Discover Countries
                </Button>
              </Link>
            </div>
          </motion.div>
        ) : (
          <>
            {/* Controls */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 mb-8"
            >
              <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                <div className="flex items-center space-x-4 w-full md:w-auto">
                  <div className="relative flex-1 md:w-80">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                    <input
                      type="text"
                      placeholder="Search favorites..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    />
                  </div>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as 'name' | 'date')}
                    className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  >
                    <option value="date">Sort by Date Added</option>
                    <option value="name">Sort by Name</option>
                  </select>
                </div>
                
                <div className="flex items-center space-x-3">
                  <span className="text-sm text-gray-600 dark:text-gray-300">
                    {favorites.length} favorite{favorites.length !== 1 ? 's' : ''}
                  </span>
                  {favorites.length > 0 && (
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={handleClearAll}
                    >
                      <Trash2 className="mr-2" size={16} />
                      Clear All
                    </Button>
                  )}
                </div>
              </div>
            </motion.div>

            {/* Favorites Grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filteredFavorites.map((country, index) => (
                <motion.div
                  key={country.code}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.1 * index }}
                  className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-105"
                >
                  {/* Country Header */}
                  <div className="relative">
                    <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-4">
                      <div className="flex items-center space-x-3">
                        <img
                          src={country.flag}
                          alt={`${country.name} flag`}
                          className="w-12 h-8 object-cover rounded shadow-md"
                        />
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-white truncate">
                            {country.name}
                          </h3>
                          <p className="text-blue-100 text-sm">
                            Added {new Date(country.addedAt).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    {/* Remove Button */}
                    <button
                      onClick={() => handleRemoveFavorite(country.code)}
                      className="absolute top-2 right-2 p-2 bg-red-500 hover:bg-red-600 text-white rounded-full transition-colors shadow-lg"
                      title="Remove from favorites"
                    >
                      <Heart className="fill-current" size={16} />
                    </button>
                  </div>

                  {/* Actions */}
                  <div className="p-4">
                    <div className="flex space-x-2">
                      <Link href={`/country/${encodeURIComponent(country.name)}`} className="flex-1">
                        <Button variant="outline" size="sm" className="w-full">
                          <ExternalLink className="mr-2" size={16} />
                          View Details
                        </Button>
                      </Link>
                      <Link href={`/compare?countries=${encodeURIComponent(country.name)}`}>
                        <Button variant="outline" size="sm">
                          Compare
                        </Button>
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* No Results */}
            {filteredFavorites.length === 0 && searchQuery && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-center py-12"
              >
                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 max-w-md mx-auto">
                  <Search className="mx-auto text-gray-400 mb-4" size={48} />
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                    No Results Found
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    No favorites match your search for "{searchQuery}".
                  </p>
                </div>
              </motion.div>
            )}

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-12 text-center"
            >
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  Quick Actions
                </h3>
                <div className="flex flex-wrap justify-center gap-4">
                  <Link href="/search">
                    <Button variant="outline">
                      <Search className="mr-2" size={16} />
                      Find More Countries
                    </Button>
                  </Link>
                  {favorites.length >= 2 && (
                    <Link href={`/compare?countries=${favorites.slice(0, 4).map(f => encodeURIComponent(f.name)).join(',')}`}>
                      <Button variant="outline">
                        Compare Favorites
                      </Button>
                    </Link>
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </div>
    </div>
  );
}

