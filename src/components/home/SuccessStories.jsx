"use client";
import React from "react";
import { successStories } from "@/utils/constant";
import { motion } from "framer-motion";
import { TrendingUp, MapPin, DollarSign } from "lucide-react";

const SuccessStories = () => {
  return (
    <section className="py-16 px-4 bg-gradient-to-br from-green-100 via-emerald-50 to-lime-100">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Success Stories
          </h2>
          <p className="text-gray-700 text-lg max-w-2xl mx-auto">
            Learn how farmers changed their lives with mushroom farming
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {successStories.map((story, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ y: -10 }}
            >
              {/* Profile Circle */}
              <div className="flex items-center mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-lime-500 rounded-full flex items-center justify-center text-white text-2xl font-bold mr-4">
                  {story.name.charAt(0)}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{story.name}</h3>
                  <div className="flex items-center text-sm text-gray-600">
                    <MapPin className="w-3 h-3 mr-1" />
                    {story.location}
                  </div>
                </div>
              </div>

              {/* Mushroom Type Badge */}
              <div className="mb-4">
                <span className="bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full">
                  {story.mushroom}
                </span>
              </div>

              {/* Story */}
              <p className="text-gray-700 mb-4 text-sm leading-relaxed">
                {story.story}
              </p>

              {/* Stats */}
              <div className="bg-gradient-to-br from-green-50 to-lime-50 rounded-xl p-4 space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Investment:</span>
                  <span className="font-bold text-gray-900">{story.investment}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600 flex items-center">
                    <DollarSign className="w-4 h-4 mr-1 text-green-600" />
                    Monthly Income:
                  </span>
                  <span className="font-bold text-green-600 flex items-center">
                    <TrendingUp className="w-4 h-4 mr-1" />
                    {story.monthlyIncome}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="px-8 py-4 bg-gradient-to-r from-green-600 to-lime-600 text-white rounded-full hover:shadow-xl transition-all duration-300 transform hover:scale-105 font-bold text-lg">
            Read More Stories →
          </button>
        </div>
      </div>
    </section>
  );
};

export default SuccessStories;
