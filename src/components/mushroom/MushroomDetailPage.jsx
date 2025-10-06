"use client";
import React from "react";
import { motion } from "framer-motion";
import {
  Thermometer,
  Droplets,
  Clock,
  TrendingUp,
  DollarSign,
  Sprout,
  Calendar,
  MapPin,
  CheckCircle2,
  AlertCircle,
  BookOpen,
  Lightbulb,
  ArrowLeft,
} from "lucide-react";

const MushroomDetailPage = ({ mushroom, onBack }) => {
  if (!mushroom) {
    return (
      <div className="py-16 px-4 text-center">
        <p className="text-xl text-gray-600">No mushroom selected</p>
      </div>
    );
  }

  return (
    <section className="py-8 px-4 bg-gradient-to-br from-white to-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Back Button */}
        <motion.button
          onClick={onBack}
          className="mb-6 flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow hover:shadow-md transition-all duration-300"
          whileHover={{ x: -5 }}
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-semibold">Back to Catalog</span>
        </motion.button>

        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-white to-gray-50 rounded-3xl overflow-hidden shadow-2xl mb-8 border border-gray-100"
        >
          {/* Hero Section */}
          <div className={`relative h-64 ${mushroom.color} bg-opacity-20`}>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-9xl opacity-30">{mushroom.icon}</span>
            </div>
            <div className="absolute top-6 left-6">
              <span className={`${mushroom.color} text-white text-sm font-bold px-4 py-2 rounded-full`}>
                {mushroom.category === "commercial" ? "Commercial" : "Medicinal"}
              </span>
            </div>
            <div className="absolute top-6 right-6">
              <div className="bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full">
                <span className="text-3xl">{mushroom.icon}</span>
              </div>
            </div>
          </div>

          {/* Title Section */}
          <div className="p-8">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
              {mushroom.name}
            </h1>
            <p className="text-lg text-gray-600 mb-1">{mushroom.hindiName}</p>
            <p className="text-sm text-gray-500 italic mb-6">{mushroom.scientificName}</p>
            <p className="text-lg text-gray-700 leading-relaxed">{mushroom.description}</p>
          </div>
        </motion.div>

        {/* Key Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
                <Thermometer className="w-6 h-6 text-red-600" />
              </div>
              <div className="text-sm text-gray-600 font-medium">Temperature</div>
            </div>
            <div className="text-2xl font-bold text-gray-900">{mushroom.temperature}</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <Droplets className="w-6 h-6 text-blue-600" />
              </div>
              <div className="text-sm text-gray-600 font-medium">Humidity</div>
            </div>
            <div className="text-2xl font-bold text-gray-900">{mushroom.humidity}</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 bg-lime-100 rounded-xl flex items-center justify-center">
                <Clock className="w-6 h-6 text-lime-600" />
              </div>
              <div className="text-sm text-gray-600 font-medium">Growing Time</div>
            </div>
            <div className="text-2xl font-bold text-gray-900">{mushroom.growingTime}</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-green-600" />
              </div>
              <div className="text-sm text-gray-600 font-medium">Market Price</div>
            </div>
            <div className="text-2xl font-bold text-green-600">{mushroom.marketPrice}</div>
          </motion.div>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Left Column */}
          <div className="space-y-6">
            {/* Benefits */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-gradient-to-br from-green-50 to-lime-50 rounded-2xl p-6 shadow-lg"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Health Benefits</h2>
              </div>
              <ul className="space-y-3">
                {mushroom.benefits.map((benefit, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{benefit}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Difficulty & Protein */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
              className="bg-white rounded-2xl p-6 shadow-lg"
            >
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Difficulty Level</p>
                  <span className={`text-lg font-bold px-4 py-2 rounded-full ${
                    mushroom.difficulty === "Easy" || mushroom.difficulty === "Very Easy"
                      ? "bg-green-100 text-green-700"
                      : mushroom.difficulty === "Medium"
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-red-100 text-red-700"
                  }`}>
                    {mushroom.difficulty}
                  </span>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Protein Content</p>
                  <span className="text-2xl font-bold text-green-600">{mushroom.protein}</span>
                </div>
              </div>
            </motion.div>

            {/* Growing Info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 }}
              className="bg-white rounded-2xl p-6 shadow-lg"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-lime-500 rounded-xl flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Growing Regions</h2>
              </div>
              <div className="space-y-2">
                {mushroom.growsIn.map((region, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-gray-700">
                    <Sprout className="w-4 h-4 text-green-600" />
                    <span>{region}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-orange-600" />
                  <span className="text-sm text-gray-600">Best Season:</span>
                  <span className="font-semibold text-gray-900">{mushroom.season}</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Investment & Profit */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-gradient-to-br from-green-600 to-lime-600 rounded-2xl p-6 shadow-lg text-white"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-2xl font-bold">Investment & Returns</h2>
              </div>
              <div className="space-y-4">
                <div>
                  <p className="text-green-100 text-sm mb-1">Initial Investment</p>
                  <p className="text-3xl font-bold">{mushroom.investment}</p>
                </div>
                <div className="h-px bg-white/20"></div>
                <div>
                  <p className="text-green-100 text-sm mb-1">Expected Monthly Profit</p>
                  <p className="text-3xl font-bold">{mushroom.profit}</p>
                </div>
              </div>
            </motion.div>

            {/* Cultivation Details */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
              className="bg-white rounded-2xl p-6 shadow-lg"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-purple-500 rounded-xl flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Cultivation Method</h2>
              </div>
              <p className="text-gray-700 leading-relaxed">{mushroom.cultivation}</p>
            </motion.div>

            {/* Quick Tips */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 }}
              className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6 shadow-lg border border-amber-200"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-amber-500 rounded-xl flex items-center justify-center">
                  <Lightbulb className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Pro Tips</h2>
              </div>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Maintain consistent temperature and humidity levels</span>
                </li>
                <li className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Use quality spawn from certified suppliers</span>
                </li>
                <li className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Monitor for contamination regularly</span>
                </li>
                <li className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Harvest at the right time for maximum yield</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="bg-gradient-to-r from-green-600 via-lime-600 to-emerald-500 rounded-3xl p-8 text-center text-white shadow-2xl"
        >
          <h3 className="text-3xl font-bold mb-4">Ready to Start Growing?</h3>
          <p className="text-lg mb-6 text-green-50">
            Get complete cultivation guide, training resources, and supplier contacts
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <button className="px-8 py-4 bg-white text-green-600 rounded-full font-bold hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
              Download Complete Guide
            </button>
            <button className="px-8 py-4 bg-green-700 text-white rounded-full font-bold hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
              Contact Expert
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default MushroomDetailPage;
