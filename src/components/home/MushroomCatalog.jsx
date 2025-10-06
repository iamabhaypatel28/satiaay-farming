"use client";
import React, { useState } from "react";
import { mushrooms } from "@/utils/constant";
import { motion } from "framer-motion";
import { Thermometer, Clock, TrendingUp, ChevronRight } from "lucide-react";

const MushroomCatalog = ({ onMushroomSelect }) => {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = [
    { key: "all", label: "All" },
    { key: "commercial", label: "Commercial" },
    { key: "medicinal", label: "Medicinal" },
  ];

  const filteredMushrooms = selectedCategory === "all"
    ? mushrooms
    : mushrooms.filter(m => m.category === selectedCategory);

  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Mushroom Varieties
          </h2>
          <p className="text-gray-700 text-lg max-w-2xl mx-auto">
            Complete information on 50+ mushroom varieties - cultivation, benefits, investment and profit
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex bg-gray-100 p-1 rounded-xl">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setSelectedCategory(cat.key)}
                className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                  selectedCategory === cat.key
                    ? "bg-gradient-to-r from-green-600 to-lime-600 text-white shadow-lg"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Mushroom Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredMushrooms.map((mushroom, index) => (
            <motion.div
              key={mushroom.id}
              className="group cursor-pointer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8 }}
            >
              <div className="bg-gradient-to-br from-white to-gray-50 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100">
                {/* Image */}
                <div className="relative h-56 overflow-hidden bg-gradient-to-br from-green-100 to-lime-100">
                  <div className={`absolute inset-0 ${mushroom.color} opacity-20`}></div>
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                    <span className="text-2xl">{mushroom.icon}</span>
                  </div>
                  <div className="absolute top-4 right-4">
                    <span className={`${mushroom.color} text-white text-xs font-bold px-3 py-1 rounded-full`}>
                      {mushroom.category === "commercial" ? "Commercial" : "Medicinal"}
                    </span>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-8xl opacity-50">{mushroom.icon}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {mushroom.name}
                  </h3>
                  <p className="text-sm text-gray-600 mb-1">{mushroom.hindiName}</p>
                  <p className="text-xs text-gray-500 italic mb-4">{mushroom.scientificName}</p>

                  <p className="text-gray-700 text-sm mb-4 line-clamp-2">
                    {mushroom.description}
                  </p>

                  {/* Stats */}
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-sm text-gray-600">
                      <Thermometer className="w-4 h-4 mr-2 text-green-600" />
                      <span className="font-medium">{mushroom.temperature}</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <Clock className="w-4 h-4 mr-2 text-lime-600" />
                      <span className="font-medium">{mushroom.growingTime}</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <TrendingUp className="w-4 h-4 mr-2 text-emerald-600" />
                      <span className="font-medium">{mushroom.profit}</span>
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
                    <span className="text-lg font-bold text-green-600">
                      {mushroom.marketPrice}
                    </span>
                  </div>

                  {/* View Details Button */}
                  <button
                    onClick={() => onMushroomSelect && onMushroomSelect(mushroom)}
                    className="w-full py-3 bg-gradient-to-r from-green-600 to-lime-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-300 flex items-center justify-center group-hover:shadow-xl"
                  >
                    View Details
                    <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <button className="px-8 py-4 bg-gradient-to-r from-green-600 via-lime-600 to-emerald-500 text-white rounded-full hover:shadow-2xl transition-all duration-300 transform hover:scale-105 font-bold text-lg">
            View All {mushrooms.length}+ Mushrooms →
          </button>
        </div>
      </div>
    </section>
  );
};

export default MushroomCatalog;
