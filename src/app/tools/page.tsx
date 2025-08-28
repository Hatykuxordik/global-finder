'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Calculator, 
  MapPin, 
  Clock, 
  Ruler, 
  Thermometer,
  DollarSign,
  Globe,
  Zap
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { currencyApi } from '@/lib/api';

export default function ToolsPage() {
  const [activeTab, setActiveTab] = useState('currency');
  const [currencyConverter, setCurrencyConverter] = useState({
    amount: 100,
    from: 'USD',
    to: 'EUR',
    result: null as number | null,
    loading: false
  });

  const currencies = [
    { code: 'USD', name: 'US Dollar', symbol: '$' },
    { code: 'EUR', name: 'Euro', symbol: '€' },
    { code: 'GBP', name: 'British Pound', symbol: '£' },
    { code: 'JPY', name: 'Japanese Yen', symbol: '¥' },
    { code: 'CAD', name: 'Canadian Dollar', symbol: 'C$' },
    { code: 'AUD', name: 'Australian Dollar', symbol: 'A$' },
    { code: 'NGN', name: 'Nigerian Naira', symbol: '₦' },
    { code: 'CHF', name: 'Swiss Franc', symbol: 'CHF' },
    { code: 'CNY', name: 'Chinese Yuan', symbol: '¥' },
    { code: 'INR', name: 'Indian Rupee', symbol: '₹' }
  ];

  const getCurrencySymbol = (code: string) => {
    return currencies.find(c => c.code === code)?.symbol || code;
  };

  const [distanceCalculator, setDistanceCalculator] = useState({
    lat1: 40.7128,
    lon1: -74.0060,
    lat2: 51.5074,
    lon2: -0.1278,
    result: null as number | null
  });

  const [temperatureConverter, setTemperatureConverter] = useState({
    value: 25,
    from: 'celsius',
    results: {
      celsius: 25,
      fahrenheit: 77,
      kelvin: 298.15
    }
  });

  const [timezoneConverter, setTimezoneConverter] = useState({
    time: '12:00',
    fromZone: 'America/New_York',
    toZone: 'Europe/London',
    result: null as string | null
  });

  const convertCurrency = async () => {
    setCurrencyConverter(prev => ({ ...prev, loading: true }));
    try {
      const result = await currencyApi.convertCurrency(
        currencyConverter.amount,
        currencyConverter.from,
        currencyConverter.to
      );
      setCurrencyConverter(prev => ({ ...prev, result, loading: false }));
    } catch (error) {
      console.error('Currency conversion error:', error);
      setCurrencyConverter(prev => ({ ...prev, loading: false }));
    }
  };

  const calculateDistance = () => {
    const { lat1, lon1, lat2, lon2 } = distanceCalculator;
    
    const R = 6371; // Earth's radius in kilometers
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
      Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    const distance = R * c;
    
    setDistanceCalculator(prev => ({ ...prev, result: distance }));
  };

  const convertTemperature = (value: number, from: string) => {
    let celsius: number;
    
    switch (from) {
      case 'fahrenheit':
        celsius = (value - 32) * 5/9;
        break;
      case 'kelvin':
        celsius = value - 273.15;
        break;
      default:
        celsius = value;
    }
    
    const fahrenheit = celsius * 9/5 + 32;
    const kelvin = celsius + 273.15;
    
    setTemperatureConverter(prev => ({
      ...prev,
      value,
      from,
      results: { celsius, fahrenheit, kelvin }
    }));
  };

  const convertTimezone = () => {
    try {
      const date = new Date(`2024-01-01T${timezoneConverter.time}:00`);
      const formatter = new Intl.DateTimeFormat('en-US', {
        timeZone: timezoneConverter.toZone,
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      });
      const result = formatter.format(date);
      setTimezoneConverter(prev => ({ ...prev, result }));
    } catch (error) {
      console.error('Timezone conversion error:', error);
    }
  };

  const tools = [
    { id: 'currency', label: 'Currency Converter', icon: DollarSign },
    { id: 'distance', label: 'Distance Calculator', icon: Ruler },
    { id: 'temperature', label: 'Temperature Converter', icon: Thermometer },
    { id: 'timezone', label: 'Timezone Converter', icon: Clock },
  ];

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
            <Zap className="text-blue-600 mr-3" size={32} />
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
              Global <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Tools</span>
            </h1>
          </div>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Handy calculators and converters for global data. Convert currencies, calculate distances, and more.
          </p>
        </motion.div>

        {/* Tool Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden"
        >
          {/* Tab Headers */}
          <div className="border-b border-gray-200 dark:border-gray-700">
            <div className="flex overflow-x-auto">
              {tools.map((tool) => {
                const Icon = tool.icon;
                return (
                  <button
                    key={tool.id}
                    onClick={() => setActiveTab(tool.id)}
                    className={`flex items-center space-x-2 px-6 py-4 text-sm font-medium whitespace-nowrap transition-colors ${
                      activeTab === tool.id
                        ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50 dark:bg-blue-900/20'
                        : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
                    }`}
                  >
                    <Icon size={16} />
                    <span>{tool.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {/* Currency Converter */}
            {activeTab === 'currency' && (
              <div className="space-y-6">
                <div className="flex items-center mb-4">
                  <DollarSign className="text-green-600 mr-3" size={24} />
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                    Currency Converter
                  </h2>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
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
                      value={currencyConverter.from}
                      onChange={(e) => setCurrencyConverter(prev => ({ ...prev, from: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    >
                      {currencies.map(currency => (
                        <option key={currency.code} value={currency.code}>
                          {currency.symbol} {currency.code} - {currency.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      To
                    </label>
                    <select
                      value={currencyConverter.to}
                      onChange={(e) => setCurrencyConverter(prev => ({ ...prev, to: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    >
                      {currencies.map(currency => (
                        <option key={currency.code} value={currency.code}>
                          {currency.symbol} {currency.code} - {currency.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  
                  <div className="flex items-end">
                    <Button 
                      onClick={convertCurrency}
                      disabled={currencyConverter.loading}
                      className="w-full"
                    >
                      {currencyConverter.loading ? 'Converting...' : 'Convert'}
                    </Button>
                  </div>
                </div>
                
                {currencyConverter.result !== null && (
                  <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
                    <p className="text-lg font-semibold text-green-800 dark:text-green-200">
                      {getCurrencySymbol(currencyConverter.from)}{currencyConverter.amount} = {getCurrencySymbol(currencyConverter.to)}{currencyConverter.result?.toFixed(2)}
                    </p>
                    <p className="text-sm text-green-600 dark:text-green-300 mt-1">
                      {currencyConverter.amount} {currencyConverter.from} equals {currencyConverter.result?.toFixed(2)} {currencyConverter.to}
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Distance Calculator */}
            {activeTab === 'distance' && (
              <div className="space-y-6">
                <div className="flex items-center mb-4">
                  <Ruler className="text-blue-600 mr-3" size={24} />
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                    Distance Calculator
                  </h2>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-3">Point A</h3>
                    <div className="space-y-3">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                          Latitude
                        </label>
                        <input
                          type="number"
                          step="0.0001"
                          value={distanceCalculator.lat1}
                          onChange={(e) => setDistanceCalculator(prev => ({ ...prev, lat1: Number(e.target.value) }))}
                          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                          Longitude
                        </label>
                        <input
                          type="number"
                          step="0.0001"
                          value={distanceCalculator.lon1}
                          onChange={(e) => setDistanceCalculator(prev => ({ ...prev, lon1: Number(e.target.value) }))}
                          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        />
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-3">Point B</h3>
                    <div className="space-y-3">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                          Latitude
                        </label>
                        <input
                          type="number"
                          step="0.0001"
                          value={distanceCalculator.lat2}
                          onChange={(e) => setDistanceCalculator(prev => ({ ...prev, lat2: Number(e.target.value) }))}
                          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                          Longitude
                        </label>
                        <input
                          type="number"
                          step="0.0001"
                          value={distanceCalculator.lon2}
                          onChange={(e) => setDistanceCalculator(prev => ({ ...prev, lon2: Number(e.target.value) }))}
                          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        />
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="text-center">
                  <Button onClick={calculateDistance}>
                    Calculate Distance
                  </Button>
                </div>
                
                {distanceCalculator.result !== null && (
                  <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 text-center">
                    <p className="text-lg font-semibold text-blue-800 dark:text-blue-200">
                      Distance: {distanceCalculator.result.toFixed(2)} km ({(distanceCalculator.result * 0.621371).toFixed(2)} miles)
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Temperature Converter */}
            {activeTab === 'temperature' && (
              <div className="space-y-6">
                <div className="flex items-center mb-4">
                  <Thermometer className="text-red-600 mr-3" size={24} />
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                    Temperature Converter
                  </h2>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Value
                    </label>
                    <input
                      type="number"
                      value={temperatureConverter.value}
                      onChange={(e) => {
                        const value = Number(e.target.value);
                        convertTemperature(value, temperatureConverter.from);
                      }}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      From
                    </label>
                    <select
                      value={temperatureConverter.from}
                      onChange={(e) => convertTemperature(temperatureConverter.value, e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    >
                      <option value="celsius">Celsius (°C)</option>
                      <option value="fahrenheit">Fahrenheit (°F)</option>
                      <option value="kelvin">Kelvin (K)</option>
                    </select>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 text-center">
                    <h3 className="font-semibold text-blue-800 dark:text-blue-200 mb-2">Celsius</h3>
                    <p className="text-2xl font-bold text-blue-600">{temperatureConverter.results.celsius.toFixed(2)}°C</p>
                  </div>
                  <div className="bg-red-50 dark:bg-red-900/20 rounded-lg p-4 text-center">
                    <h3 className="font-semibold text-red-800 dark:text-red-200 mb-2">Fahrenheit</h3>
                    <p className="text-2xl font-bold text-red-600">{temperatureConverter.results.fahrenheit.toFixed(2)}°F</p>
                  </div>
                  <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4 text-center">
                    <h3 className="font-semibold text-purple-800 dark:text-purple-200 mb-2">Kelvin</h3>
                    <p className="text-2xl font-bold text-purple-600">{temperatureConverter.results.kelvin.toFixed(2)}K</p>
                  </div>
                </div>
              </div>
            )}

            {/* Timezone Converter */}
            {activeTab === 'timezone' && (
              <div className="space-y-6">
                <div className="flex items-center mb-4">
                  <Clock className="text-indigo-600 mr-3" size={24} />
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                    Timezone Converter
                  </h2>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Time
                    </label>
                    <input
                      type="time"
                      value={timezoneConverter.time}
                      onChange={(e) => setTimezoneConverter(prev => ({ ...prev, time: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      From Timezone
                    </label>
                    <select
                      value={timezoneConverter.fromZone}
                      onChange={(e) => setTimezoneConverter(prev => ({ ...prev, fromZone: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    >
                      <option value="America/New_York">New York (EST)</option>
                      <option value="America/Los_Angeles">Los Angeles (PST)</option>
                      <option value="Europe/London">London (GMT)</option>
                      <option value="Europe/Paris">Paris (CET)</option>
                      <option value="Asia/Tokyo">Tokyo (JST)</option>
                      <option value="Asia/Shanghai">Shanghai (CST)</option>
                      <option value="Australia/Sydney">Sydney (AEST)</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      To Timezone
                    </label>
                    <select
                      value={timezoneConverter.toZone}
                      onChange={(e) => setTimezoneConverter(prev => ({ ...prev, toZone: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    >
                      <option value="Europe/London">London (GMT)</option>
                      <option value="America/New_York">New York (EST)</option>
                      <option value="America/Los_Angeles">Los Angeles (PST)</option>
                      <option value="Europe/Paris">Paris (CET)</option>
                      <option value="Asia/Tokyo">Tokyo (JST)</option>
                      <option value="Asia/Shanghai">Shanghai (CST)</option>
                      <option value="Australia/Sydney">Sydney (AEST)</option>
                    </select>
                  </div>
                  
                  <div className="flex items-end">
                    <Button onClick={convertTimezone} className="w-full">
                      Convert
                    </Button>
                  </div>
                </div>
                
                {timezoneConverter.result && (
                  <div className="bg-indigo-50 dark:bg-indigo-900/20 rounded-lg p-4 text-center">
                    <p className="text-lg font-semibold text-indigo-800 dark:text-indigo-200">
                      {timezoneConverter.time} in {timezoneConverter.fromZone.split('/')[1]} = {timezoneConverter.result} in {timezoneConverter.toZone.split('/')[1]}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

