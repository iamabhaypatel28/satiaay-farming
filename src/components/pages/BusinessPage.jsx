"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ShoppingCart,
  Package,
  Truck,
  Phone,
  Mail,
  MapPin,
  Check,
  Star,
  ExternalLink,
  Send,
  Users,
  TrendingUp,
  Award,
  Info,
} from "lucide-react";

const BusinessPage = () => {
  const [orderForm, setOrderForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    quantity: "",
    message: "",
  });

  const oysterMushroom = {
    name: "Oyster Mushroom",
    hindiName: "ऑयस्टर मशरूम",
    scientificName: "Pleurotus ostreatus",
    icon: "🦪",
    description: "Fresh, organically grown Oyster Mushrooms available for bulk orders. Best quality guaranteed with All India delivery.",
    features: [
      "100% Organic & Fresh",
      "Harvested Daily",
      "Quality Assured",
      "Vacuum Packed",
      "All India Delivery",
      "Bulk Orders Welcome"
    ],
  };

  const bulkPricing = [
    { quantity: "1-5 kg", price: "₹250/kg", savings: "Best for Home Use" },
    { quantity: "5-10 kg", price: "₹220/kg", savings: "Save ₹20/kg" },
    { quantity: "10-25 kg", price: "₹190/kg", savings: "Save ₹30/kg" },
    { quantity: "25+ kg", price: "Contact Us", savings: "Best Wholesale Price" },
  ];

  const marketplaces = [
    {
      name: "Amazon",
      link: "#",
      icon: "🛒",
      color: "bg-orange-500",
    },
    {
      name: "Flipkart",
      link: "#",
      icon: "🏪",
      color: "bg-yellow-500",
    },
    {
      name: "BigBasket",
      link: "#",
      icon: "🛍️",
      color: "bg-red-500",
    },
  ];

  const handleInputChange = (e) => {
    setOrderForm({
      ...orderForm,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Order submission logic here
    const whatsappMessage = `*New Order Request*\n\nName: ${orderForm.name}\nPhone: ${orderForm.phone}\nEmail: ${orderForm.email}\nAddress: ${orderForm.address}\nQuantity: ${orderForm.quantity} kg\nMessage: ${orderForm.message}`;
    const whatsappLink = `https://wa.me/917383320534?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(whatsappLink, '_blank');
  };

  return (
    <section className="pt-35 pb-16 px-4 bg-gradient-to-br from-white via-green-50 to-lime-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Notice Banner */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="bg-gradient-to-r from-green-600 via-lime-600 to-emerald-600 rounded-2xl p-6 shadow-lg text-white text-center">
            <div className="flex items-center justify-center gap-3 mb-2">
              <Info className="w-6 h-6" />
              <h3 className="text-xl font-bold">Local Production Notice</h3>
            </div>
            <p className="text-green-50 text-lg">
              Currently, we are only producing <span className="font-bold text-white">Oyster Mushrooms</span> in our local area near <span className="font-bold text-white">Visavadar, Gujarat</span>
            </p>
          </div>
        </motion.div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Order Fresh Oyster Mushrooms
          </h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Premium quality Oyster Mushrooms delivered across India
          </p>
        </motion.div>

        {/* Product Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-3xl p-8 mb-12 shadow-2xl border-2 border-teal-200"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Product Info */}
            <div>
              <div className="flex items-center gap-4 mb-4">
                <span className="text-6xl">{oysterMushroom.icon}</span>
                <div>
                  <h2 className="text-3xl font-bold text-gray-900">{oysterMushroom.name}</h2>
                  <p className="text-lg text-gray-600">{oysterMushroom.hindiName}</p>
                  <p className="text-sm text-gray-500 italic">{oysterMushroom.scientificName}</p>
                </div>
              </div>

              <p className="text-gray-700 text-lg mb-6">{oysterMushroom.description}</p>

              <div className="grid grid-cols-2 gap-3">
                {oysterMushroom.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-sm text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex items-center gap-2">
                <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                <span className="text-sm text-gray-600 ml-2">(4.9/5 Rating)</span>
              </div>
            </div>

            {/* Why Choose Us */}
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Award className="w-6 h-6 text-green-600" />
                Why Choose Satiaay Farming?
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Package className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Farm Fresh Quality</h4>
                    <p className="text-sm text-gray-600">Harvested daily and delivered within 24-48 hours</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Users className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Trusted by 1000+ Customers</h4>
                    <p className="text-sm text-gray-600">Serving restaurants, hotels, and homes across India</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <TrendingUp className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Competitive Pricing</h4>
                    <p className="text-sm text-gray-600">Best wholesale rates for bulk orders</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bulk Pricing */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-12"
        >
          <h3 className="text-3xl font-bold text-gray-900 text-center mb-8">
            Bulk Order Pricing
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {bulkPricing.map((tier, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl p-6 shadow-lg border-2 border-green-200 hover:border-green-400 transition-all"
              >
                <div className="text-center">
                  <Package className="w-12 h-12 text-green-600 mx-auto mb-4" />
                  <h4 className="text-xl font-bold text-gray-900 mb-2">{tier.quantity}</h4>
                  <div className="text-3xl font-bold text-green-600 mb-2">{tier.price}</div>
                  <div className="text-sm text-gray-600 bg-green-50 py-2 px-3 rounded-full">
                    {tier.savings}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          <p className="text-center text-gray-600 mt-6 text-sm">
            * Prices may vary based on location and seasonal availability
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Direct Order Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="bg-gradient-to-br from-green-600 to-lime-600 rounded-2xl p-8 shadow-lg text-white h-full">
              <h3 className="text-2xl font-bold mb-2 flex items-center gap-2">
                <Phone className="w-6 h-6" />
                Order Directly from Us
              </h3>
              <p className="text-green-100 mb-6">Get better prices and faster delivery</p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={orderForm.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-white text-gray-900 border-2 border-green-300 focus:border-white focus:ring-2 focus:ring-white focus:outline-none placeholder-gray-500 shadow-sm"
                    placeholder="Enter your name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Phone Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={orderForm.phone}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-white text-gray-900 border-2 border-green-300 focus:border-white focus:ring-2 focus:ring-white focus:outline-none placeholder-gray-500 shadow-sm"
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={orderForm.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg bg-white text-gray-900 border-2 border-green-300 focus:border-white focus:ring-2 focus:ring-white focus:outline-none placeholder-gray-500 shadow-sm"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Delivery Address *</label>
                  <input
                    type="text"
                    name="address"
                    value={orderForm.address}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-white text-gray-900 border-2 border-green-300 focus:border-white focus:ring-2 focus:ring-white focus:outline-none placeholder-gray-500 shadow-sm"
                    placeholder="City, State"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Quantity (kg) *</label>
                  <input
                    type="number"
                    name="quantity"
                    value={orderForm.quantity}
                    onChange={handleInputChange}
                    required
                    min="1"
                    className="w-full px-4 py-3 rounded-lg bg-white text-gray-900 border-2 border-green-300 focus:border-white focus:ring-2 focus:ring-white focus:outline-none placeholder-gray-500 shadow-sm"
                    placeholder="Enter quantity in kg"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Additional Message</label>
                  <textarea
                    name="message"
                    value={orderForm.message}
                    onChange={handleInputChange}
                    rows="3"
                    className="w-full px-4 py-3 rounded-lg bg-white text-gray-900 border-2 border-green-300 focus:border-white focus:ring-2 focus:ring-white focus:outline-none placeholder-gray-500 resize-none shadow-sm"
                    placeholder="Any special requirements or delivery instructions"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-white text-green-600 rounded-lg font-bold text-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 group"
                >
                  <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  Send Order Request via WhatsApp
                </button>
              </form>

              <div className="mt-6 pt-6 border-t border-green-400">
                <h4 className="font-semibold mb-3">Contact Information:</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    <span>+91 7383320534, +91 8866383506</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    <span>abhayribadiya123@gmail.com</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 mt-0.5" />
                    <span>Junagadh Road, Visavadar, Gujarat 362130</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Marketplace Links */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="bg-white rounded-2xl p-8 shadow-lg h-full">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <ShoppingCart className="w-6 h-6 text-green-600" />
                Buy from Marketplaces
              </h3>
              <p className="text-gray-600 mb-6">
                Order our fresh Oyster Mushrooms from your favorite online marketplace
              </p>
              <div className="space-y-4">
                {marketplaces.map((marketplace, index) => (
                  <a
                    key={index}
                    href={marketplace.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl hover:shadow-lg transition-all duration-300 group"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 ${marketplace.color} rounded-lg flex items-center justify-center text-2xl`}>
                        {marketplace.icon}
                      </div>
                      <span className="text-lg font-semibold text-gray-900">{marketplace.name}</span>
                    </div>
                    <ExternalLink className="w-5 h-5 text-gray-400 group-hover:text-green-600 transition-colors" />
                  </a>
                ))}
              </div>

              <div className="mt-6 p-4 bg-green-50 rounded-xl border border-green-200">
                <p className="text-sm text-green-800">
                  <strong>Note:</strong> Available in select cities. Check availability in your area.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Delivery Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-12 bg-white rounded-2xl p-8 shadow-lg"
        >
          <div className="flex items-center gap-3 mb-6">
            <Truck className="w-8 h-8 text-green-600" />
            <h3 className="text-2xl font-bold text-gray-900">Delivery Information</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-4">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Truck className="w-8 h-8 text-green-600" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">All India Delivery</h4>
              <p className="text-sm text-gray-600">We deliver to all major cities across India</p>
            </div>
            <div className="text-center p-4">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Package className="w-8 h-8 text-blue-600" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Secure Packaging</h4>
              <p className="text-sm text-gray-600">Vacuum sealed to maintain freshness</p>
            </div>
            <div className="text-center p-4">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Check className="w-8 h-8 text-purple-600" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Quality Guaranteed</h4>
              <p className="text-sm text-gray-600">100% satisfaction or money back</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default BusinessPage;
