"use client";
import React from "react";
import { farmingSteps } from "@/utils/constant";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const FarmingSteps = () => {
  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Farming Process
          </h2>
          <p className="text-gray-700 text-lg max-w-2xl mx-auto">
            Start mushroom farming in 6 easy steps
          </p>
        </div>

        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-green-200 via-lime-200 to-emerald-200 transform -translate-x-1/2"></div>

          {farmingSteps.map((step, index) => (
            <motion.div
              key={step.step}
              className={`relative mb-12 ${
                index % 2 === 0 ? "lg:pr-1/2" : "lg:pl-1/2 lg:text-right"
              }`}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
            >
              <div className="lg:absolute lg:top-0 lg:w-12 lg:h-12 hidden lg:flex items-center justify-center bg-gradient-to-br from-green-500 to-lime-500 rounded-full text-white font-bold text-lg shadow-lg left-1/2 transform -translate-x-1/2">
                {step.step}
              </div>

              <div className={`bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 ${
                index % 2 === 0 ? "lg:mr-8" : "lg:ml-8"
              }`}>
                <div className="flex items-start lg:hidden mb-3">
                  <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-green-500 to-lime-500 rounded-full flex items-center justify-center text-white font-bold mr-4">
                    {step.step}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900">{step.title}</h3>
                  </div>
                </div>

                <div className="hidden lg:block mb-3">
                  <h3 className="text-xl font-bold text-gray-900">{step.title}</h3>
                </div>

                <div className="flex items-center mb-3">
                  <span className="bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full">
                    {step.duration}
                  </span>
                </div>

                <p className="text-gray-700 mb-4">{step.description}</p>

                <ul className="space-y-2">
                  {step.details.map((detail, idx) => (
                    <li key={idx} className="flex items-start text-sm text-gray-600">
                      <CheckCircle2 className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="px-8 py-4 bg-gradient-to-r from-green-600 to-lime-600 text-white rounded-full hover:shadow-xl transition-all duration-300 transform hover:scale-105 font-bold text-lg">
            Download Complete Guide (PDF) →
          </button>
        </div>
      </div>
    </section>
  );
};

export default FarmingSteps;
