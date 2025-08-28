'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Globe, Clock, Wifi, AlertCircle, RefreshCw, ExternalLink } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { locationApi, weatherApi, countriesApi } from '@/lib/api';
import { LocationData, WeatherData, Country } from '@/types';

export default function LocationPage() {
  const [location, setLocation] = useState<LocationData | null>(null);
  const [country, setCountry] = useState<Country | null>(null);
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [permissionDenied, setPermissionDenied] = useState(false);

  const getCurrentLocation = async () => {
    setLoading(true);
    setError(null);
    setPermissionDenied(false);

    try {
      // Try browser geolocation first
      if ('geolocation' in navigator) {
        navigator.geolocation.getCurrentPosition(
          async (position) => {
            try {
              const { latitude, longitude } = position.coords;
              
              // Get location details from IP API as fallback for city/country info
              const ipLocation = await locationApi.getCurrentLocation();
              
              const locationData: LocationData = {
                country: ipLocation?.country || 'Unknown',
                city: ipLocation?.city || 'Unknown',
                region: ipLocation?.region || 'Unknown',
                lat: latitude,
                lon: longitude,
                ip: ipLocation?.ip || 'Unknown'
              };
              
              setLocation(locationData);
              
              // Get detailed country information
              if (locationData.country !== 'Unknown') {
                const countryData = await countriesApi.getCountryByName(locationData.country);
                setCountry(countryData);
              }
              
              // Get weather data
              const weatherData = await weatherApi.getWeather(latitude, longitude);
              setWeather(weatherData);
              
            } catch (err) {
              console.error('Error getting location details:', err);
              setError('Failed to get location details');
            } finally {
              setLoading(false);
            }
          },
          async (error) => {
            console.error('Geolocation error:', error);
            setPermissionDenied(true);
            
            // Fallback to IP-based location
            try {
              const ipLocation = await locationApi.getCurrentLocation();
              if (ipLocation) {
                setLocation(ipLocation);
                
                // Get detailed country information
                const countryData = await countriesApi.getCountryByName(ipLocation.country);
                setCountry(countryData);
                
                // Get weather data
                const weatherData = await weatherApi.getWeather(ipLocation.lat, ipLocation.lon);
                setWeather(weatherData);
              } else {
                setError('Unable to determine your location');
              }
            } catch (err) {
              setError('Failed to get your location. Please check your internet connection.');
            } finally {
              setLoading(false);
            }
          },
          {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 300000 // 5 minutes
          }
        );
      } else {
        // No geolocation support, use IP-based location
        const ipLocation = await locationApi.getCurrentLocation();
        if (ipLocation) {
          setLocation(ipLocation);
          
          // Get detailed country information
          const countryData = await countriesApi.getCountryByName(ipLocation.country);
          setCountry(countryData);
          
          // Get weather data
          const weatherData = await weatherApi.getWeather(ipLocation.lat, ipLocation.lon);
          setWeather(weatherData);
        } else {
          setError('Unable to determine your location');
        }
        setLoading(false);
      }
    } catch (err) {
      console.error('Location error:', err);
      setError('Failed to get your location. Please try again.');
      setLoading(false);
    }
  };

  useEffect(() => {
    // Auto-detect location on page load
    getCurrentLocation();
  }, []);

  const formatCoordinates = (lat: number, lon: number) => {
    const latDir = lat >= 0 ? 'N' : 'S';
    const lonDir = lon >= 0 ? 'E' : 'W';
    return `${Math.abs(lat).toFixed(4)}°${latDir}, ${Math.abs(lon).toFixed(4)}°${lonDir}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-indigo-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center mb-4">
            <MapPin className="text-blue-600 mr-3" size={32} />
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
              Find My <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Location</span>
            </h1>
          </div>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Discover where you are in the world. Get detailed information about your current location, weather, and country data.
          </p>
        </motion.div>

        {/* Loading State */}
        {loading && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center py-12"
          >
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Finding Your Location...
              </h2>
              <p className="text-gray-600 dark:text-gray-300">
                {permissionDenied ? 
                  'Using IP-based location detection...' : 
                  'Please allow location access for more accurate results'
                }
              </p>
            </div>
          </motion.div>
        )}

        {/* Error State */}
        {error && !loading && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center py-12"
          >
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
              <AlertCircle className="mx-auto text-red-500 mb-4" size={48} />
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Location Error
              </h2>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                {error}
              </p>
              <Button onClick={getCurrentLocation}>
                <RefreshCw className="mr-2" size={16} />
                Try Again
              </Button>
            </div>
          </motion.div>
        )}

        {/* Location Results */}
        {location && !loading && (
          <div className="space-y-8">
            {/* Main Location Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden"
            >
              {/* Header */}
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 text-white">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    {country && (
                      <img
                        src={country.flags.png}
                        alt={`${country.name.common} flag`}
                        className="w-16 h-12 object-cover rounded-lg shadow-lg"
                      />
                    )}
                    <div>
                      <h2 className="text-2xl md:text-3xl font-bold">
                        {location.city}, {location.region}
                      </h2>
                      <p className="text-blue-100 text-lg">
                        {location.country}
                      </p>
                      <p className="text-blue-200 text-sm">
                        {formatCoordinates(location.lat, location.lon)}
                      </p>
                    </div>
                  </div>
                  {permissionDenied && (
                    <div className="text-right">
                      <Wifi className="text-blue-200 mb-1" size={20} />
                      <p className="text-xs text-blue-200">IP-based</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Location Details */}
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                      Location Details
                    </h3>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400">City:</span>
                        <span className="font-medium text-gray-900 dark:text-white">
                          {location.city}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Region:</span>
                        <span className="font-medium text-gray-900 dark:text-white">
                          {location.region}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Country:</span>
                        <span className="font-medium text-gray-900 dark:text-white">
                          {location.country}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400">IP Address:</span>
                        <span className="font-medium text-gray-900 dark:text-white">
                          {location.ip}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                      Coordinates
                    </h3>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Latitude:</span>
                        <span className="font-medium text-gray-900 dark:text-white">
                          {location.lat.toFixed(6)}°
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Longitude:</span>
                        <span className="font-medium text-gray-900 dark:text-white">
                          {location.lon.toFixed(6)}°
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Format:</span>
                        <span className="font-medium text-gray-900 dark:text-white">
                          {formatCoordinates(location.lat, location.lon)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Weather Card */}
            {weather && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="text-4xl">{weather.icon}</div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                        Current Weather
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300">{weather.condition}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-4xl font-bold text-gray-900 dark:text-white">
                      {weather.temperature}°C
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Wind: {weather.windSpeed} km/h
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-4 justify-center"
            >
              <Button onClick={getCurrentLocation}>
                <RefreshCw className="mr-2" size={16} />
                Refresh Location
              </Button>
              
              {country && (
                <Link href={`/country/${encodeURIComponent(country.name.common)}`}>
                  <Button variant="outline">
                    <ExternalLink className="mr-2" size={16} />
                    View Country Details
                  </Button>
                </Link>
              )}
              
              <Link href="/search">
                <Button variant="outline">
                  <Globe className="mr-2" size={16} />
                  Explore Other Countries
                </Button>
              </Link>
            </motion.div>

            {/* Privacy Notice */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 text-center"
            >
              <p className="text-sm text-blue-800 dark:text-blue-200">
                🔒 Your location data is not stored or shared. We use it only to provide you with relevant information.
              </p>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
}

