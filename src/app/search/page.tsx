"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Search, MapPin, Globe, Users, DollarSign } from "lucide-react";
import SearchBar from "@/components/ui/SearchBar";
import { Button } from "@/components/ui/Button";
import { useCountrySearch } from "@/hooks/useCountries";
import { Country } from "@/types";
import Link from "next/link";
import Image from "next/image";
import { countriesApi } from "@/lib/api";

export default function SearchPage() {
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
  const { suggestions, loading, searchCountries } = useCountrySearch();

  const handleSearch = (query: string) => {
    searchCountries(query);
  };

  const handleSelectCountry = (country: Country) => {
    setSelectedCountry(country);
  };

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat().format(num);
  };

  const handlePopularClick = async (countryName: string) => {
    try {
      const data = await countriesApi.getCountryByName(countryName);
      if (data) {
        setSelectedCountry(data);
      }
    } catch (error) {
      console.error("Failed to fetch popular country:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-100 dark:from-gray-900 dark:via-gray-800 dark:to-indigo-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Search{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
              Countries
            </span>
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Discover detailed information about any country in the world. Get
            real-time data, weather, currency rates, and more.
          </p>
        </motion.div>

        {/* Search Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-2xl mx-auto mb-12"
        >
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
            <div className="flex items-center mb-6">
              <Search className="text-blue-600 mr-3" size={24} />
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                Find Your Country
              </h2>
            </div>

            <SearchBar
              placeholder="Type a country name (e.g., United States, Japan, Brazil)..."
              onSearch={handleSearch}
              onSelect={handleSelectCountry}
              suggestions={suggestions}
              loading={loading}
              className="w-full"
            />

            <div className="mt-4 text-sm text-gray-500 dark:text-gray-400">
              💡 Try typing: "United", "Jap", "Braz" to see autocomplete
              suggestions
            </div>
          </div>
        </motion.div>

        {/* Selected Country Details */}
        {selectedCountry && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto mb-12"
          >
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden">
              {/* Country Header */}
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 text-white">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <img
                      src={selectedCountry.flags.png}
                      alt={`${selectedCountry.name.common} flag`}
                      className="w-16 h-12 object-cover rounded-lg shadow-lg"
                    />
                    <div>
                      <h2 className="text-2xl md:text-3xl font-bold">
                        {selectedCountry.name.common}
                      </h2>
                      <p className="text-blue-100">
                        {selectedCountry.name.official}
                      </p>
                    </div>
                  </div>
                  <Link
                    href={`/country/${encodeURIComponent(
                      selectedCountry.name.common
                    )}`}
                  >
                    <Button variant="secondary" size="lg">
                      View Details
                    </Button>
                  </Link>
                </div>
              </div>

              {/* Quick Info Grid */}
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {/* Capital */}
                  <div className="flex items-center space-x-3">
                    <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-lg">
                      <MapPin
                        className="text-blue-600 dark:text-blue-400"
                        size={20}
                      />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        Capital
                      </p>
                      <p className="font-semibold text-gray-900 dark:text-white">
                        {selectedCountry.capital?.[0] || "N/A"}
                      </p>
                    </div>
                  </div>

                  {/* Region */}
                  <div className="flex items-center space-x-3">
                    <div className="p-3 bg-green-100 dark:bg-green-900 rounded-lg">
                      <Globe
                        className="text-green-600 dark:text-green-400"
                        size={20}
                      />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        Region
                      </p>
                      <p className="font-semibold text-gray-900 dark:text-white">
                        {selectedCountry.region}
                      </p>
                    </div>
                  </div>

                  {/* Population */}
                  <div className="flex items-center space-x-3">
                    <div className="p-3 bg-purple-100 dark:bg-purple-900 rounded-lg">
                      <Users
                        className="text-purple-600 dark:text-purple-400"
                        size={20}
                      />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        Population
                      </p>
                      <p className="font-semibold text-gray-900 dark:text-white">
                        {formatNumber(selectedCountry.population)}
                      </p>
                    </div>
                  </div>

                  {/* Currency */}
                  <div className="flex items-center space-x-3">
                    <div className="p-3 bg-yellow-100 dark:bg-yellow-900 rounded-lg">
                      <DollarSign
                        className="text-yellow-600 dark:text-yellow-400"
                        size={20}
                      />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        Currency
                      </p>
                      <p className="font-semibold text-gray-900 dark:text-white">
                        {selectedCountry.currencies
                          ? Object.values(selectedCountry.currencies)[0]
                              ?.name || "N/A"
                          : "N/A"}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-8 flex flex-wrap gap-4">
                  <Link
                    href={`/country/${encodeURIComponent(
                      selectedCountry.name.common
                    )}`}
                  >
                    <Button>
                      <Search className="mr-2" size={16} />
                      Full Details
                    </Button>
                  </Link>
                  <Link
                    href={`/compare?countries=${encodeURIComponent(
                      selectedCountry.name.common
                    )}`}
                  >
                    <Button variant="outline">Compare Countries</Button>
                  </Link>
                  <Button variant="outline">Add to Favorites</Button>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Popular Countries */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="max-w-6xl mx-auto"
        >
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            Popular Countries
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[
              { name: "United States", cca2: "US" },
              { name: "United Kingdom", cca2: "GB" },
              { name: "Japan", cca2: "JP" },
              { name: "Germany", cca2: "DE" },
              { name: "France", cca2: "FR" },
              { name: "Brazil", cca2: "BR" },
              { name: "Nigeria", cca2: "NG" },
              { name: "China", cca2: "CN" },
              { name: "Australia", cca2: "AU" },
              { name: "Canada", cca2: "CA" },
              { name: "Italy", cca2: "IT" },
              { name: "Spain", cca2: "ES" },
            ].map((country, index) => (
              <motion.button
                key={country.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 * index }}
                onClick={() => handlePopularClick(country.name)}
                className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-md hover:shadow-lg transition-all duration-200 hover:scale-105 text-center"
              >
                <Image
                  src={`https://flagcdn.com/w40/${country.cca2.toLowerCase()}.png`}
                  alt={`${country.name} flag`}
                  width={40}
                  height={30}
                  className="mx-auto mb-2 rounded"
                />
                <p className="text-sm font-medium text-gray-900 dark:text-white">
                  {country.name}
                </p>
              </motion.button>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
