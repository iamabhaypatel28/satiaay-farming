"use client";
import { Leaf, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Youtube } from "lucide-react";
import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-green-900 via-emerald-900 to-lime-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Section */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-lime-400 rounded-lg flex items-center justify-center">
                <Leaf className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold">Satiaay Farming</h3>
            </div>
            <p className="text-green-100 text-sm mb-4">
              India's largest mushroom farming platform. We help farmers succeed in mushroom cultivation with complete information and guidance.
            </p>
            <div className="flex space-x-3">
              <a href="#" className="w-8 h-8 bg-green-700 hover:bg-green-600 rounded-full flex items-center justify-center transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 bg-green-700 hover:bg-green-600 rounded-full flex items-center justify-center transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 bg-green-700 hover:bg-green-600 rounded-full flex items-center justify-center transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 bg-green-700 hover:bg-green-600 rounded-full flex items-center justify-center transition-colors">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-green-100 hover:text-white transition-colors">Mushroom Types</a></li>
              <li><a href="#" className="text-green-100 hover:text-white transition-colors">Farming Guide</a></li>
              <li><a href="#" className="text-green-100 hover:text-white transition-colors">Business Plan</a></li>
              <li><a href="#" className="text-green-100 hover:text-white transition-colors">Training Programs</a></li>
              <li><a href="#" className="text-green-100 hover:text-white transition-colors">Success Stories</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Resources</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-green-100 hover:text-white transition-colors">Blog</a></li>
              <li><a href="#" className="text-green-100 hover:text-white transition-colors">Video Tutorials</a></li>
              <li><a href="#" className="text-green-100 hover:text-white transition-colors">PDF Guides</a></li>
              <li><a href="#" className="text-green-100 hover:text-white transition-colors">FAQs</a></li>
              <li><a href="#" className="text-green-100 hover:text-white transition-colors">Contact Us</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-green-400 mt-0.5" />
                <span className="text-green-100 text-sm">
                  Junagadh Road, Visavadar<br />
                  Gujarat 362130
                </span>
              </li>
              <li className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-green-400 mt-0.5" />
                <div className="text-green-100 text-sm">
                  <div>+91 7383320534</div>
                  <div>+91 8866383506</div>
                </div>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-green-400" />
                <span className="text-green-100 text-sm">abhayribadiya123@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-green-700 mt-8 pt-6 text-center">
          <p className="text-green-200 text-sm">
            © 2025 Satiaay Farming. All rights reserved. Made with ❤️ for Indian Farmers
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
