"use client";

import { Header, Footer, HomePage, MushroomVarieties, MushroomDetailPage, BusinessPage } from "@/components/Index";
import { useState } from "react";

export default function Home() {
  const [currentPage, setCurrentPage] = useState("home");
  const [selectedMushroom, setSelectedMushroom] = useState(null);

  const handleNavigate = (page) => {
    setCurrentPage(page);
    setSelectedMushroom(null);
  };

  const handleMushroomSelect = (mushroom) => {
    setSelectedMushroom(mushroom);
  };

  const handleBackFromDetail = () => {
    setSelectedMushroom(null);
  };

  const renderCurrentPage = () => {
    // If mushroom is selected, show detail page
    if (selectedMushroom) {
      return (
        <div className="min-h-screen bg-gradient-to-br from-green-50 to-lime-50">
          <main className="pt-20">
            <MushroomDetailPage mushroom={selectedMushroom} onBack={handleBackFromDetail} />
          </main>
        </div>
      );
    }

    switch (currentPage) {
      case "home":
        return <HomePage />;
      case "mushrooms":
        return <MushroomVarieties onMushroomSelect={handleMushroomSelect} />;
      case "farming":
        return (
          <div className="min-h-screen bg-gradient-to-br from-green-50 to-lime-50 pt-24">
            <div className="max-w-7xl mx-auto px-4 py-16">
              <div className="text-center">
                <h1 className="text-4xl font-bold text-gray-900 mb-8">Farming Guide</h1>
                <p className="text-lg text-gray-600">
                  Complete farming guide - Coming soon!
                </p>
              </div>
            </div>
          </div>
        );
      case "business":
        return <BusinessPage />;
      case "about":
        return (
          <div className="min-h-screen bg-gradient-to-br from-green-50 to-lime-50 pt-24">
            <div className="max-w-7xl mx-auto px-4 py-16">
              <div className="text-center">
                <h1 className="text-4xl font-bold text-gray-900 mb-8">हमारे बारे में</h1>
                <div className="max-w-3xl mx-auto">
                  <p className="text-lg text-gray-600 mb-6">
                    मशरूम खेती - भारत का सबसे बड़ा मशरूम फार्मिंग प्लेटफॉर्म। हम किसानों को
                    मशरूम की खेती में सफल होने के लिए पूरी जानकारी और मार्गदर्शन प्रदान करते हैं।
                  </p>
                  <p className="text-lg text-gray-600 mb-6">
                    हमारा उद्देश्य है कि हर किसान कम जगह और कम निवेश में मशरूम की खेती से
                    अच्छी आय कमा सके।
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-2xl">🍄</span>
                      </div>
                      <h3 className="text-xl font-semibold mb-2">50+ किस्में</h3>
                      <p className="text-gray-600">विभिन्न प्रकार की मशरूम की जानकारी</p>
                    </div>
                    <div className="text-center">
                      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-2xl">📚</span>
                      </div>
                      <h3 className="text-xl font-semibold mb-2">पूरी गाइड</h3>
                      <p className="text-gray-600">Step-by-step खेती की जानकारी</p>
                    </div>
                    <div className="text-center">
                      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-2xl">⭐</span>
                      </div>
                      <h3 className="text-xl font-semibold mb-2">सफलता</h3>
                      <p className="text-gray-600">हजारों किसानों की सफलता</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      default:
        return <HomePage />;
    }
  };

  return (
    <div>
      <Header onNavigate={handleNavigate} currentPage={currentPage} />
      {renderCurrentPage()}
      <Footer />
    </div>
  );
}
