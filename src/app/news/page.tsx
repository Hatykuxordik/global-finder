"use client";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Newspaper,
  Briefcase,
  GraduationCap,
  Globe,
  ExternalLink,
  Calendar,
  MapPin,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { newsApi, NewsItem } from "@/lib/api"; // Import NewsItem from api

export default function NewsPage() {
  const [activeTab, setActiveTab] = useState<
    "news" | "employment" | "scholarship"
  >("news");
  const [newsItems, setNewsItems] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    const fetchNews = async () => {
      setLoading(true);
      try {
        let data: NewsItem[] = [];
        if (activeTab === "news") {
          // Fetch live global news from GNews API
          data = await newsApi.getGlobalNews();
        } else if (activeTab === "employment") {
          // For employment, you would integrate a real job API here.
          // For now, it uses sample data.
          data = await newsApi.getEmploymentOpportunities();
        } else if (activeTab === "scholarship") {
          // For scholarships, you would integrate a real scholarship API here.
          // For now, it uses sample data.
          data = await newsApi.getScholarshipOpportunities();
        }
        setNewsItems(data);
      } catch (error) {
        console.error("Failed to fetch news:", error);
        setNewsItems([]);
      } finally {
        setLoading(false);
      }
    };
    fetchNews();
  }, [activeTab]);
  const formatDate = (dateString: string) => {
    try {
      return new Date(dateString).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
    } catch (e) {
      return dateString; // Return original if invalid date
    }
  };
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "news":
        return <Newspaper className="text-blue-600" size={20} />;
      case "employment":
        return <Briefcase className="text-green-600" size={20} />;
      case "scholarship":
        return <GraduationCap className="text-purple-600" size={20} />;
      default:
        return <Globe className="text-gray-600" size={20} />;
    }
  };
  const tabs = [
    { id: "news", label: "Global News", icon: Newspaper, color: "blue" },
    { id: "employment", label: "Employment", icon: Briefcase, color: "green" },
    {
      id: "scholarship",
      label: "Scholarships",
      icon: GraduationCap,
      color: "purple",
    },
  ];
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-100 dark:from-gray-900 dark:via-gray-800 dark:to-indigo-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center mb-4">
            <Globe className="text-blue-600 mr-3" size={32} />
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
              Global{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                Updates
              </span>
            </h1>
          </div>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Stay informed with the latest global news, employment opportunities,
            and scholarship programs from around the world.
          </p>
        </motion.div>
        {/* Tab Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden mb-8"
        >
          <div className="border-b border-gray-200 dark:border-gray-700">
            <div className="flex overflow-x-auto">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`flex items-center space-x-2 px-6 py-4 text-sm font-medium whitespace-nowrap transition-colors ${
                      activeTab === tab.id
                        ? `text-${tab.color}-600 border-b-2 border-${tab.color}-600 bg-${tab.color}-50 dark:bg-${tab.color}-900/20`
                        : "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
                    }`}
                  >
                    <Icon size={16} />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>
        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {loading ? (
            <div className="flex justify-center items-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
          ) : (
            <div className="grid gap-6">
              {newsItems.length > 0 ? (
                newsItems.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-shadow p-6"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        {getCategoryIcon(item.category)}
                        <div>
                          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-1">
                            {item.title}
                          </h3>
                          <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                            <div className="flex items-center space-x-1">
                              <Calendar size={14} />
                              <span>{formatDate(item.publishedAt)}</span>
                            </div>
                            {item.country && (
                              <div className="flex items-center space-x-1">
                                <MapPin size={14} />
                                <span>{item.country}</span>
                              </div>
                            )}
                            {item.location && (
                              <div className="flex items-center space-x-1">
                                <MapPin size={14} />
                                <span>{item.location}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => window.open(item.url, "_blank")}
                        className="flex items-center space-x-1"
                      >
                        <ExternalLink size={14} />
                        <span>Read More</span>
                      </Button>
                    </div>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      {item.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                        Source: {item.source}
                      </span>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          item.category === "news"
                            ? "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300"
                            : item.category === "employment"
                            ? "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300"
                            : "bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-300"
                        }`}
                      >
                        {item.category.charAt(0).toUpperCase() +
                          item.category.slice(1)}
                      </span>
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="text-center py-12 text-gray-600 dark:text-gray-400">
                  No items found for this category.
                </div>
              )}
            </div>
          )}
        </motion.div>
        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-12"
        >
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Stay Updated</h3>
            <p className="text-blue-100 mb-6">
              Get the latest global updates, opportunities, and news delivered
              to your inbox.
            </p>
            <Button
              variant="secondary"
              size="lg"
              className="bg-white text-blue-600 hover:bg-gray-100"
            >
              Subscribe to Updates
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
