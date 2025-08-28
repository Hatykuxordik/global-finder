"use client";

import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  MapPin,
  Users,
  Globe,
  Clock,
  DollarSign,
  Languages,
  Heart,
  Share2,
  ArrowLeft,
  Cloud,
  Thermometer,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { useCountryDetails } from "@/hooks/useCountries";
import { useFavorites } from "@/hooks/useFavorites";
import { weatherApi, locationApi, newsApi } from "@/lib/api";
import { WeatherData, NewsArticle } from "@/types";

export default function CountryDetailsPage() {
  const params = useParams();
  const countryName = decodeURIComponent(params.name as string);
  const { country, loading, error } = useCountryDetails(countryName);
  const { isFavorite, toggleFavorite } = useFavorites();
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [news, setNews] = useState<NewsArticle[]>([]);
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    if (country) {
      // Load weather data for capital city
      if (country.latlng && country.latlng.length === 2) {
        weatherApi
          .getWeather(country.latlng[0], country.latlng[1])
          .then(setWeather)
          .catch(console.error);
      }

      // Load news
      newsApi
        .getGlobalNews(country.name.common)
        .then(setNews)
        .catch(console.error);
    }
  }, [country]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-indigo-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-300">
            Loading country details...
          </p>
        </div>
      </div>
    );
  }

  if (error || !country) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-indigo-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Country Not Found
          </h1>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            We could not find information for this country. Please check the
            spelling and try again.
          </p>
          <Link href="/search">
            <Button>
              <ArrowLeft className="mr-2" size={16} />
              Back to Search
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat().format(num);
  };

  const handleToggleFavorite = () => {
    toggleFavorite({
      code: country.cca3,
      name: country.name.common,
      flag: country.flags.png,
    });
  };

  const tabs = [
    { id: "overview", label: "Overview", icon: Globe },
    { id: "geography", label: "Geography", icon: MapPin },
    { id: "demographics", label: "Demographics", icon: Users },
    { id: "news", label: "News", icon: Share2 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-indigo-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6"
        >
          <Link href="/search">
            <Button variant="outline" size="sm">
              <ArrowLeft className="mr-2" size={16} />
              Back to Search
            </Button>
          </Link>
        </motion.div>

        {/* Country Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden mb-8"
        >
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-8 text-white">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between">
              <div className="flex items-center space-x-6 mb-4 md:mb-0">
                <img
                  src={country.flags.png}
                  alt={`${country.name.common} flag`}
                  className="w-20 h-15 object-cover rounded-lg shadow-lg"
                />
                <div>
                  <h1 className="text-3xl md:text-4xl font-bold mb-2">
                    {country.name.common}
                  </h1>
                  <p className="text-blue-100 text-lg">
                    {country.name.official}
                  </p>
                  <p className="text-blue-200 text-sm mt-1">
                    {country.region} • {country.subregion}
                  </p>
                </div>
              </div>

              <div className="flex space-x-3">
                <Button
                  variant="secondary"
                  onClick={handleToggleFavorite}
                  className="flex items-center"
                >
                  <Heart
                    className={`mr-2 ${
                      isFavorite(country.cca3)
                        ? "fill-red-500 text-red-500"
                        : ""
                    }`}
                    size={16}
                  />
                  {isFavorite(country.cca3)
                    ? "Favourited"
                    : "Add to Favourites"}
                </Button>
                <Button variant="secondary">
                  <Share2 className="mr-2" size={16} />
                  Share
                </Button>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="p-6 bg-gray-50 dark:bg-gray-700">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <MapPin className="mx-auto text-blue-600 mb-2" size={24} />
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Capital
                </p>
                <p className="font-semibold text-gray-900 dark:text-white">
                  {country.capital?.[0] || "N/A"}
                </p>
              </div>
              <div className="text-center">
                <Users className="mx-auto text-green-600 mb-2" size={24} />
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Population
                </p>
                <p className="font-semibold text-gray-900 dark:text-white">
                  {formatNumber(country.population)}
                </p>
              </div>
              <div className="text-center">
                <Globe className="mx-auto text-purple-600 mb-2" size={24} />
                <p className="text-sm text-gray-500 dark:text-gray-400">Area</p>
                <p className="font-semibold text-gray-900 dark:text-white">
                  {formatNumber(country.area)} km²
                </p>
              </div>
              <div className="text-center">
                <DollarSign
                  className="mx-auto text-yellow-600 mb-2"
                  size={24}
                />
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Currency
                </p>
                <p className="font-semibold text-gray-900 dark:text-white">
                  {country.currencies
                    ? Object.values(country.currencies)[0]?.name || "N/A"
                    : "N/A"}
                </p>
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
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 mb-8"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="text-3xl">{weather.icon}</div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Current Weather in {country.capital?.[0]}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    {weather.condition}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-3xl font-bold text-gray-900 dark:text-white">
                  {weather.temperature}°C
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Wind: {weather.windSpeed} km/h
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Basic Country Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden p-6"
        >
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Country Information
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Basic Information
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">
                    Official Name:
                  </span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {country.name.official}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">
                    Region:
                  </span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {country.region}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">
                    Subregion:
                  </span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {country.subregion || "N/A"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">
                    Continents:
                  </span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {country.continents?.join(", ") || "N/A"}
                  </span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Languages & Currency
              </h3>
              <div className="space-y-3">
                <div>
                  <span className="text-gray-600 dark:text-gray-400">
                    Languages:
                  </span>
                  <div className="mt-1">
                    {country.languages
                      ? Object.values(country.languages).map((lang, index) => (
                          <span
                            key={index}
                            className="inline-block bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs px-2 py-1 rounded mr-2 mb-1"
                          >
                            {lang}
                          </span>
                        ))
                      : "N/A"}
                  </div>
                </div>
                <div>
                  <span className="text-gray-600 dark:text-gray-400">
                    Currency:
                  </span>
                  <div className="mt-1">
                    {country.currencies
                      ? Object.entries(country.currencies).map(
                          ([code, currency]) => (
                            <span
                              key={code}
                              className="inline-block bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 text-xs px-2 py-1 rounded mr-2 mb-1"
                            >
                              {currency.name} ({currency.symbol})
                            </span>
                          )
                        )
                      : "N/A"}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
