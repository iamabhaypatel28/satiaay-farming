"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { mushrooms } from "@/utils/constant";
import {
  Thermometer,
  Droplets,
  Clock,
  TrendingUp,
  DollarSign,
  Filter,
  Grid3x3,
  List,
  ChevronRight,
  Info,
} from "lucide-react";

const MushroomVarieties = ({ onMushroomSelect }) => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [viewMode, setViewMode] = useState("grid"); // 'grid' or 'table'

  const categories = [
    { key: "all", label: "All Varieties", count: mushrooms.length },
    {
      key: "commercial",
      label: "Commercial",
      count: mushrooms.filter(m => m.category === "commercial").length,
      description: "High demand mushrooms suitable for large-scale farming"
    },
    {
      key: "medicinal",
      label: "Medicinal",
      count: mushrooms.filter(m => m.category === "medicinal").length,
      description: "Mushrooms with therapeutic and health benefits"
    },
  ];

  const filteredMushrooms = selectedCategory === "all"
    ? mushrooms
    : mushrooms.filter(m => m.category === selectedCategory);

  return (
    <section className="py-16 px-4 bg-gradient-to-br from-white via-green-50 to-lime-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Mushroom Varieties
          </h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Complete information on 50+ mushroom varieties - cultivation, benefits, investment and profit
          </p>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <div className="bg-white rounded-2xl p-4 shadow-lg">
            <div className="flex flex-wrap gap-4 justify-between items-center mb-4">
              <div className="flex items-center gap-2">
                <Filter className="w-5 h-5 text-gray-600" />
                <span className="font-semibold text-gray-900">Filter by Category:</span>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-2 rounded-lg transition-all ${
                    viewMode === "grid"
                      ? "bg-green-600 text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  <Grid3x3 className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setViewMode("table")}
                  className={`p-2 rounded-lg transition-all ${
                    viewMode === "table"
                      ? "bg-green-600 text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  <List className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {categories.map((cat) => (
                <button
                  key={cat.key}
                  onClick={() => setSelectedCategory(cat.key)}
                  className={`text-left p-4 rounded-xl transition-all duration-300 ${
                    selectedCategory === cat.key
                      ? "bg-gradient-to-r from-green-600 to-lime-600 text-white shadow-lg scale-105"
                      : "bg-gray-50 text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-lg">{cat.label}</span>
                    <span className={`text-sm font-semibold px-3 py-1 rounded-full ${
                      selectedCategory === cat.key
                        ? "bg-white/20"
                        : "bg-green-100 text-green-700"
                    }`}>
                      {cat.count}
                    </span>
                  </div>
                  {cat.description && (
                    <p className={`text-sm ${
                      selectedCategory === cat.key ? "text-green-50" : "text-gray-600"
                    }`}>
                      {cat.description}
                    </p>
                  )}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Results Count */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-6"
        >
          <p className="text-gray-700 text-lg">
            Showing <span className="font-bold text-green-600">{filteredMushrooms.length}</span> varieties
          </p>
        </motion.div>

        {/* Grid View */}
        {viewMode === "grid" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMushrooms.map((mushroom, index) => (
              <motion.div
                key={mushroom.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group cursor-pointer"
                whileHover={{ y: -5 }}
                onClick={() => onMushroomSelect && onMushroomSelect(mushroom)}
              >
                {/* Header */}
                <div className={`relative h-32 ${mushroom.color} bg-opacity-20`}>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-6xl opacity-30">{mushroom.icon}</span>
                  </div>
                  <div className="absolute top-3 left-3">
                    <span className={`${mushroom.color} text-white text-xs font-bold px-3 py-1 rounded-full`}>
                      {mushroom.category === "commercial" ? "Commercial" : "Medicinal"}
                    </span>
                  </div>
                  <div className="absolute top-3 right-3">
                    <div className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                      <span className="text-xl">{mushroom.icon}</span>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{mushroom.name}</h3>
                  <p className="text-xs text-gray-500 italic mb-3">{mushroom.scientificName}</p>

                  {/* Quick Stats */}
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600 flex items-center gap-1">
                        <Thermometer className="w-4 h-4 text-red-500" />
                        Temp:
                      </span>
                      <span className="font-semibold text-gray-900">{mushroom.temperature}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600 flex items-center gap-1">
                        <Clock className="w-4 h-4 text-lime-600" />
                        Time:
                      </span>
                      <span className="font-semibold text-gray-900">{mushroom.growingTime}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600 flex items-center gap-1">
                        <DollarSign className="w-4 h-4 text-green-600" />
                        Price:
                      </span>
                      <span className="font-semibold text-green-600">{mushroom.marketPrice}</span>
                    </div>
                  </div>

                  {/* Difficulty Badge */}
                  <div className="flex items-center justify-between mb-4">
                    <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
                      mushroom.difficulty === "Easy" || mushroom.difficulty === "Very Easy"
                        ? "bg-green-100 text-green-700"
                        : mushroom.difficulty === "Medium"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-red-100 text-red-700"
                    }`}>
                      {mushroom.difficulty}
                    </span>
                  </div>

                  {/* View Details Button */}
                  <button className="w-full py-2 bg-gradient-to-r from-green-600 to-lime-600 text-white rounded-lg font-semibold text-sm hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 group-hover:gap-3">
                    View Details
                    <ChevronRight className="w-4 h-4 transition-transform" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Table View */}
        {viewMode === "table" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white rounded-2xl shadow-lg overflow-hidden"
          >
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gradient-to-r from-green-600 to-lime-600 text-white">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-bold">Mushroom</th>
                    <th className="px-6 py-4 text-left text-sm font-bold">Category</th>
                    <th className="px-6 py-4 text-left text-sm font-bold">Temperature</th>
                    <th className="px-6 py-4 text-left text-sm font-bold">Growing Time</th>
                    <th className="px-6 py-4 text-left text-sm font-bold">Difficulty</th>
                    <th className="px-6 py-4 text-left text-sm font-bold">Investment</th>
                    <th className="px-6 py-4 text-left text-sm font-bold">Market Price</th>
                    <th className="px-6 py-4 text-center text-sm font-bold">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredMushrooms.map((mushroom, index) => (
                    <motion.tr
                      key={mushroom.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="border-b border-gray-100 hover:bg-green-50 transition-colors cursor-pointer"
                      onClick={() => onMushroomSelect && onMushroomSelect(mushroom)}
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{mushroom.icon}</span>
                          <div>
                            <div className="font-bold text-gray-900">{mushroom.name}</div>
                            <div className="text-xs text-gray-500">{mushroom.hindiName}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
                          mushroom.category === "commercial"
                            ? "bg-blue-100 text-blue-700"
                            : "bg-purple-100 text-purple-700"
                        }`}>
                          {mushroom.category === "commercial" ? "Commercial" : "Medicinal"}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-700">{mushroom.temperature}</td>
                      <td className="px-6 py-4 text-sm text-gray-700">{mushroom.growingTime}</td>
                      <td className="px-6 py-4">
                        <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
                          mushroom.difficulty === "Easy" || mushroom.difficulty === "Very Easy"
                            ? "bg-green-100 text-green-700"
                            : mushroom.difficulty === "Medium"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-red-100 text-red-700"
                        }`}>
                          {mushroom.difficulty}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm font-semibold text-gray-900">{mushroom.investment}</td>
                      <td className="px-6 py-4 text-sm font-bold text-green-600">{mushroom.marketPrice}</td>
                      <td className="px-6 py-4 text-center">
                        <button className="p-2 bg-green-100 text-green-600 rounded-lg hover:bg-green-600 hover:text-white transition-all">
                          <Info className="w-4 h-4" />
                        </button>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}

        {/* Info Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <div className="bg-gradient-to-br from-green-50 to-lime-50 rounded-2xl p-6 border border-green-200">
            <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center mb-4">
              <Thermometer className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Climate Requirements</h3>
            <p className="text-gray-700 text-sm">
              Each mushroom variety requires specific temperature and humidity conditions for optimal growth.
            </p>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 border border-blue-200">
            <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center mb-4">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Investment & Returns</h3>
            <p className="text-gray-700 text-sm">
              Start with low investment and earn 2-3x returns within weeks depending on variety.
            </p>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border border-purple-200">
            <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center mb-4">
              <Droplets className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Cultivation Support</h3>
            <p className="text-gray-700 text-sm">
              Get complete guidance on substrate preparation, spawning, and harvesting for each variety.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default MushroomVarieties;
